var W = window.innerWidth || document.documentElement.clientWidth;

// DOMContentLoaded イベントで初期化
document.addEventListener('DOMContentLoaded', function() {

    // ロゴの分割エフェクト
    var logoElements = [];
    
    function initLogoSplitEffect() {
        var logoSplits = document.querySelectorAll('.logo-split');
        logoSplits.forEach(function(logo) {
            var container = logo.querySelector('.logo-container');
            var top = logo.querySelector('.logo-top');
            var bottom = logo.querySelector('.logo-bottom');
            var topImg = top ? top.querySelector('img') : null;
            var bottomImg = bottom ? bottom.querySelector('img') : null;
            
            // 背景画像を使っているかどうかを判定
            var isBackgroundImage = !topImg || !bottomImg;
            
            var logoData = {
                logo: logo,
                container: container,
                top: top,
                bottom: bottom,
                topImg: topImg,
                bottomImg: bottomImg,
                imgHeight: 0,
                halfHeight: 0,
                setup: false,
                currentOffsetX: 0,
                targetOffsetX: 0,
                isBackgroundImage: isBackgroundImage
            };
            
            logoElements.push(logoData);
            
            // 画像の読み込み完了を待つ
            function setupSplit() {
                if (isBackgroundImage) {
                    // 背景画像の場合：画像の実際のサイズを取得するために一時的なimg要素を作成
                    var tempImg = new Image();
                    // 背景画像のURLを直接指定（CSSのパスに合わせる）
                    tempImg.src = 'assets/images/svg/raccagni.svg';
                    
                    tempImg.onload = function() {
                        var imgWidth = tempImg.width;
                        var imgHeight = tempImg.height;
                        var containerWidth = container ? container.offsetWidth : 0;
                        
                        if (containerWidth === 0) {
                            setTimeout(setupSplit, 100);
                            return;
                        }
                        
                        // コンテナの幅に基づいて高さを計算
                        var aspectRatio = imgHeight / imgWidth;
                        var calculatedHeight = containerWidth * aspectRatio;
                        
                        if (container) {
                            container.style.height = calculatedHeight + 'px';
                        }
                        
                        var halfHeight = calculatedHeight / 2;
                        logoData.imgHeight = calculatedHeight;
                        logoData.halfHeight = halfHeight;
                        logoData.setup = true;
                        
                        // 初期位置をリセット
                        logoData.currentOffsetX = 0;
                        logoData.targetOffsetX = 0;
                    };
                    
                    tempImg.onerror = function() {
                        // 画像の読み込みに失敗した場合、デフォルト値を使用
                        var containerWidth = container ? container.offsetWidth : 0;
                        if (containerWidth === 0) {
                            containerWidth = 15 * (window.innerWidth || document.documentElement.clientWidth) / 100;
                        }
                        var estimatedHeight = containerWidth * 1.5; // 仮のアスペクト比
                        if (container) {
                            container.style.height = estimatedHeight + 'px';
                        }
                        logoData.imgHeight = estimatedHeight;
                        logoData.halfHeight = estimatedHeight / 2;
                        logoData.setup = true;
                        logoData.currentOffsetX = 0;
                        logoData.targetOffsetX = 0;
                    };
                    
                    // 画像が既にキャッシュされている場合
                    if (tempImg.complete) {
                        tempImg.onload();
                    }
                    
                    // タイムアウト処理
                    setTimeout(function() {
                        if (!logoData.setup) {
                            var containerWidth = container ? container.offsetWidth : 0;
                            if (containerWidth === 0) {
                                containerWidth = 15 * (window.innerWidth || document.documentElement.clientWidth) / 100;
                            }
                            var estimatedHeight = containerWidth * 1.5; // 仮のアスペクト比
                            if (container) {
                                container.style.height = estimatedHeight + 'px';
                            }
                            logoData.imgHeight = estimatedHeight;
                            logoData.halfHeight = estimatedHeight / 2;
                            logoData.setup = true;
                            logoData.currentOffsetX = 0;
                            logoData.targetOffsetX = 0;
                        }
                    }, 1000);
                } else {
                    // img要素の場合：画像の高さを基準に分割
                    var imgHeight = topImg.offsetHeight || topImg.naturalHeight || topImg.height || 0;
                    
                    if (imgHeight === 0 || !imgHeight) {
                        setTimeout(setupSplit, 100);
                        return;
                    }
                    
                    var halfHeight = imgHeight / 2;
                    logoData.imgHeight = imgHeight;
                    logoData.halfHeight = halfHeight;
                    logoData.setup = true;
                    
                    // コンテナの高さを設定
                    if (container) {
                        container.style.height = imgHeight + 'px';
                    }
                    
                    // 上下のパーツの高さを設定
                    if (top) {
                        top.style.height = halfHeight + 'px';
                        top.style.overflow = 'hidden';
                        top.style.position = 'relative';
                    }
                    if (bottom) {
                        bottom.style.height = halfHeight + 'px';
                        bottom.style.overflow = 'hidden';
                        bottom.style.position = 'relative';
                    }
                    
                    // 画像の位置を調整（上下に分割）
                    if (topImg) {
                        topImg.style.marginTop = '0';
                        topImg.style.display = 'block';
                        topImg.style.width = '100%';
                        topImg.style.height = 'auto';
                    }
                    
                    if (bottomImg) {
                        bottomImg.style.marginTop = '-' + halfHeight + 'px';
                        bottomImg.style.display = 'block';
                        bottomImg.style.width = '100%';
                        bottomImg.style.height = 'auto';
                    }
                }
            }
            
            // 画像の読み込み完了を監視（img要素がある場合のみ）
            if (!isBackgroundImage) {
                function checkImageLoad() {
                    if (topImg.complete && bottomImg.complete) {
                        setTimeout(setupSplit, 50);
                    } else {
                        topImg.addEventListener('load', function() {
                            setTimeout(setupSplit, 50);
                        });
                        
                        bottomImg.addEventListener('load', function() {
                            setTimeout(setupSplit, 50);
                        });
                    }
                }
                
                if (topImg.complete && bottomImg.complete) {
                    setTimeout(setupSplit, 50);
                } else {
                    checkImageLoad();
                    setTimeout(function() {
                        if (!logoData.setup) {
                            setupSplit();
                        }
                    }, 500);
                }
            } else {
                // 背景画像の場合は即座にセットアップ
                setTimeout(setupSplit, 100);
            }
        });
    }
    
    // イージング関数（ease-out）
    function easeOut(current, target, factor) {
        return current + (target - current) * factor;
    }
    
    // 最後のマウス移動時刻を記録
    var lastMouseMoveTime = Date.now();
    
    // アニメーションループ
    function animateLogos() {
        // 441px以下の場合はアニメーションを無効化
        var windowWidth = window.innerWidth || document.documentElement.clientWidth;
        if (windowWidth <= 441) {
            requestAnimationFrame(animateLogos);
            return;
        }
        
        // マウスが止まってから1秒経過したかチェック
        var currentTime = Date.now();
        var timeSinceLastMove = currentTime - lastMouseMoveTime;
        
        logoElements.forEach(function(logoData) {
            if (!logoData.setup) return;
            
            // マウスが止まってから1秒経過したら、目標値を0にリセット
            if (timeSinceLastMove >= 1000) {
                logoData.targetOffsetX = 0;
            }
            
            // 現在の値を目標値に向かってイージング
            var factor = 0.15; // イージングの強度（0.1-0.2が滑らか）
            var newOffsetX = easeOut(logoData.currentOffsetX, logoData.targetOffsetX, factor);
            
            // 値が変化した場合のみ更新
            if (Math.abs(newOffsetX - logoData.currentOffsetX) > 0.001) {
                logoData.currentOffsetX = newOffsetX;
                
                // 上下のパーツを逆方向にずらす
                if (logoData.top) {
                    logoData.top.style.transform = 'translateX(' + newOffsetX + 'px)';
                }
                if (logoData.bottom) {
                    logoData.bottom.style.transform = 'translateX(' + (-newOffsetX) + 'px)';
                }
            }
        });
        
        // 常にアニメーションを続ける
        requestAnimationFrame(animateLogos);
    }
    
    // アニメーションループを開始
    requestAnimationFrame(animateLogos);
    
    // 画面全体のマウス移動イベント
    document.addEventListener('mousemove', function(e) {
        // 441px以下の場合はアニメーションを無効化
        var windowWidth = window.innerWidth || document.documentElement.clientWidth;
        if (windowWidth <= 441) {
            return;
        }
        
        // 最後のマウス移動時刻を更新
        lastMouseMoveTime = Date.now();
        
        logoElements.forEach(function(logoData) {
            if (!logoData.setup) return;
            
            var logo = logoData.logo;
            var rect = logo.getBoundingClientRect();
            var logoWidth = rect.width;
            var logoHeight = rect.height;
            
            if (!rect || !logoWidth || !logoHeight) return;
            
            // ロゴの中心位置を計算
            var centerX = rect.left + logoWidth / 2;
            var centerY = rect.top + logoHeight / 2;
            
            // 画面の中心位置を計算（左右対称にするため）
            var screenCenterX = windowWidth / 2;
            
            // マウス位置を画面の中心からの相対位置に変換
            var mouseX = e.pageX;
            var relativeX = mouseX - screenCenterX;
            
            // 判定範囲を画面幅の半分に設定（左右対称）
            var sensitivityRange = windowWidth / 2;
            
            // マウス位置を-1から1の範囲に正規化（左右対称に反応）
            var normalizedX = relativeX / sensitivityRange;
            
            // 正規化値を-1から1の範囲に制限
            normalizedX = Math.max(-1, Math.min(1, normalizedX));
            
            // ずれの量（最大3px）
            var maxOffset = 3;
            var offsetX = normalizedX * maxOffset;
            
            // 念のため、offsetXも-3から3の範囲に制限
            offsetX = Math.max(-maxOffset, Math.min(maxOffset, offsetX));
            
            // 目標値を設定（イージングで滑らかに追従）
            logoData.targetOffsetX = offsetX;
        });
    });
    
    // ロゴの分割エフェクトを初期化
    initLogoSplitEffect();
    
    // プロダクトメニューのホバー処理
    var dmenu = document.getElementById('dmenu');
    var productBar = document.getElementById('productBar');
    
    if (dmenu && productBar) {
        dmenu.addEventListener('mouseover', function(e) {
            productBar.classList.add('active');
        });
    }
    
    // ビデオ/メインコンテンツのホバー処理
    var bgndVideo = document.getElementById('bgndVideo');
    var mainCont = document.getElementById('mainCont');
    
    if (productBar) {
        if (bgndVideo) {
            bgndVideo.addEventListener('mouseover', function(e) {
                productBar.classList.remove('active');
            });
        }
        if (mainCont) {
            mainCont.addEventListener('mouseover', function(e) {
                productBar.classList.remove('active');
            });
        }
    }
    
    var options = { 
        videoId: '1f0yknwSDr8',
        //videoId: 'ab0TSkLe-E0',
        start: 3, 
        muteButtonClass: 'tubular-mute',
        
        /*
        ratio: 16/9, // usually either 4/3 or 16/9 -- tweak as needed
        mute: true,
        repeat: true,
        width: window.innerWidth || document.documentElement.clientWidth, // no need to override
        wrapperZIndex: 99,
        playButtonClass: 'tubular-play',
        pauseButtonClass: 'tubular-pause',
        volumeUpClass: 'tubular-volume-up',
        volumeDownClass: 'tubular-volume-down',
        increaseVolumeBy: 10, // increment value; volume range is 1-100
        */
    };
    
    //     if(W > 768){
    // //        $('#bgndVideo').tubular({
    // //               videoId: '1f0yknwSDr8' 
    // //         });
    //         
    //         $('#bgndVideo').tubular(options);
    //     }
    //     else{
    //         $('#novideo').toggleClass('active');
    //     }
    
    ScrollValue();
    
    // メニュートリガーのクリック処理
    document.addEventListener('click', function(e) {
        if (e.target.closest('.menu-trigger')) {
            var trigger = e.target.closest('.menu-trigger');
            var sideBar = document.getElementById('sideBar');
            
            if (trigger) {
                trigger.classList.toggle('active');
            }
            if (sideBar) {
                sideBar.classList.toggle('active');
            }
            //        if(FLAG != true){GmenuOpen();}
            //        else{GmenuClose();}
        }
    });
    
});

// window.load イベント
window.addEventListener('load', function(){
    
    var bgndVideo = document.getElementById('bgndVideo');
    if (bgndVideo) {
        setTimeout(function() {
            bgndVideo.classList.add('active');
        }, 3000);
    }
    
    var aboutSection = document.getElementById('ABOUT');
    if (aboutSection) {
        var boxes = aboutSection.querySelectorAll('.box');
        boxes.forEach(function(box, index) {
            setTimeout(function() {
                box.classList.add('active');
            }, 400 + (index * 100));
        });
    }
    
    var orderSection = document.getElementById('ORDER');
    if (orderSection) {
        var mainCont = orderSection.querySelector('#mainCont');
        if (mainCont) {
            setTimeout(function() {
                mainCont.classList.add('active');
            }, 600);
        }
        
        var orderItems = orderSection.querySelectorAll('#mainCont ul li');
        orderItems.forEach(function(item, index) {
            setTimeout(function() {
                item.classList.add('active');
            }, 800 + (index * 100));
        });
    }
    
});

function ScrollValue(){
    window.addEventListener('scroll', function() {
        var ScrTop = window.pageYOffset || document.documentElement.scrollTop;
        var h = window.innerHeight || document.documentElement.clientHeight;

        var h1Elements = document.querySelectorAll('h1');
        h1Elements.forEach(function(h1) {
            if (ScrTop >= h - 50) {
                h1.classList.add('active');
            } else if (ScrTop < h) {
                h1.classList.remove('active');
            }
        });
    });
}
