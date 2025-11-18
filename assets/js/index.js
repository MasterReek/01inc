 var W = $(window).width();


$(document).ready( function() {

    // ロゴの分割エフェクト
    var logoElements = [];
    
    function initLogoSplitEffect() {
        $('.logo-split').each(function() {
            var $logo = $(this);
            var $container = $logo.find('.logo-container');
            var $top = $logo.find('.logo-top');
            var $bottom = $logo.find('.logo-bottom');
            var $topImg = $top.find('img');
            var $bottomImg = $bottom.find('img');
            
            // 背景画像を使っているかどうかを判定
            var isBackgroundImage = $topImg.length === 0;
            
            var logoData = {
                $logo: $logo,
                $container: $container,
                $top: $top,
                $bottom: $bottom,
                $topImg: $topImg,
                $bottomImg: $bottomImg,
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
                        var containerWidth = $container.width();
                        
                        if (containerWidth === 0) {
                            setTimeout(setupSplit, 100);
                            return;
                        }
                        
                        // コンテナの幅に基づいて高さを計算
                        var aspectRatio = imgHeight / imgWidth;
                        var calculatedHeight = containerWidth * aspectRatio;
                        
                        $container.css('height', calculatedHeight + 'px');
                        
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
                        var containerWidth = $container.width() || 15 * $(window).width() / 100;
                        var estimatedHeight = containerWidth * 1.5; // 仮のアスペクト比
                        $container.css('height', estimatedHeight + 'px');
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
                            var containerWidth = $container.width() || 15 * $(window).width() / 100;
                            var estimatedHeight = containerWidth * 1.5; // 仮のアスペクト比
                            $container.css('height', estimatedHeight + 'px');
                            logoData.imgHeight = estimatedHeight;
                            logoData.halfHeight = estimatedHeight / 2;
                            logoData.setup = true;
                            logoData.currentOffsetX = 0;
                            logoData.targetOffsetX = 0;
                        }
                    }, 1000);
                } else {
                    // img要素の場合：画像の高さを基準に分割
                    var imgHeight = $topImg.height() || $topImg[0].naturalHeight || $topImg[0].height;
                    
                    if (imgHeight === 0 || !imgHeight) {
                        setTimeout(setupSplit, 100);
                        return;
                    }
                    
                    var halfHeight = imgHeight / 2;
                    logoData.imgHeight = imgHeight;
                    logoData.halfHeight = halfHeight;
                    logoData.setup = true;
                    
                    // コンテナの高さを設定
                    $container.css('height', imgHeight + 'px');
                    
                    // 上下のパーツの高さを設定
                    $top.css({
                        'height': halfHeight + 'px',
                        'overflow': 'hidden',
                        'position': 'relative'
                    });
                    $bottom.css({
                        'height': halfHeight + 'px',
                        'overflow': 'hidden',
                        'position': 'relative'
                    });
                    
                    // 画像の位置を調整（上下に分割）
                    $topImg.css({
                        'margin-top': '0',
                        'display': 'block',
                        'width': '100%',
                        'height': 'auto'
                    });
                    
                    $bottomImg.css({
                        'margin-top': '-' + halfHeight + 'px',
                        'display': 'block',
                        'width': '100%',
                        'height': 'auto'
                    });
                }
            }
            
            // 画像の読み込み完了を監視（img要素がある場合のみ）
            if (!isBackgroundImage) {
                function checkImageLoad() {
                    if ($topImg[0].complete && $bottomImg[0].complete) {
                        setTimeout(setupSplit, 50);
                    } else {
                        $topImg.on('load', function() {
                            setTimeout(setupSplit, 50);
                        });
                        
                        $bottomImg.on('load', function() {
                            setTimeout(setupSplit, 50);
                        });
                    }
                }
                
                if ($topImg[0].complete && $bottomImg[0].complete) {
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
        if ($(window).width() <= 441) {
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
                logoData.$top.css('transform', 'translateX(' + newOffsetX + 'px)');
                logoData.$bottom.css('transform', 'translateX(' + (-newOffsetX) + 'px)');
            }
        });
        
        // 常にアニメーションを続ける
        requestAnimationFrame(animateLogos);
    }
    
    // アニメーションループを開始
    requestAnimationFrame(animateLogos);
    
    // 画面全体のマウス移動イベント
    $(document).on('mousemove', function(e) {
        // 441px以下の場合はアニメーションを無効化
        if ($(window).width() <= 441) {
            return;
        }
        
        // 最後のマウス移動時刻を更新
        lastMouseMoveTime = Date.now();
        
        logoElements.forEach(function(logoData) {
            if (!logoData.setup) return;
            
            var $logo = logoData.$logo;
            var offset = $logo.offset();
            var logoWidth = $logo.width();
            var logoHeight = $logo.height();
            
            if (!offset || !logoWidth || !logoHeight) return;
            
            // ロゴの中心位置を計算
            var centerX = offset.left + logoWidth / 2;
            var centerY = offset.top + logoHeight / 2;
            
            // 画面の中心位置を計算（左右対称にするため）
            var windowWidth = $(window).width();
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
    
  $('#dmenu')
    // マウスポインターが画像に乗った時の動作
    .mouseover(function(e) {
      $('#productBar').addClass('active');
    })

    $('#bgndVideo,#mainCont')
    // マウスポインターが画像に乗った時の動作
    .mouseover(function(e) {
      $('#productBar').removeClass('active');
    })
  
  	var options = { 
		videoId: '1f0yknwSDr8',
		//videoId: 'ab0TSkLe-E0',
		start: 3, 
		muteButtonClass: 'tubular-mute',
		
		/*
		ratio: 16/9, // usually either 4/3 or 16/9 -- tweak as needed
		mute: true,
		repeat: true,
		width: $(window).width(), // no need to override
		wrapperZIndex: 99,
		playButtonClass: 'tubular-play',
		pauseButtonClass: 'tubular-pause',
		volumeUpClass: 'tubular-volume-up',
		volumeDownClass: 'tubular-volume-down',
		increaseVolumeBy: 10, // increment value; volume range is 1-100
		*/
	};
    
    if(W > 768){
//        $('#bgndVideo').tubular({
//               videoId: '1f0yknwSDr8' 
//         });
        
        $('#bgndVideo').tubular(options);
    }
    else{
        $('#novideo').toggleClass('active');
    }

    
    ScrollValue();
    
    $(document).on('click', '.menu-trigger', function(){
        
        $(this).toggleClass('active');
        $('#sideBar').toggleClass('active');
//        if(FLAG != true){GmenuOpen();}
//        else{GmenuClose();}
 
    });
    
    
});



$(window).load(function(){
    
    
    $('#bgndVideo').delay(3000).queue(function() {$(this).addClass('active').dequeue();});
    
if($('#ABOUT').length){
    $('.box:nth-child(1)').delay(400).queue(function() {$(this).addClass('active').dequeue();});
    $('.box:nth-child(2)').delay(500).queue(function() {$(this).addClass('active').dequeue();}); 
    $('.box:nth-child(3)').delay(600).queue(function() {$(this).addClass('active').dequeue();}); 
    $('.box:nth-child(4)').delay(700).queue(function() {$(this).addClass('active').dequeue();}); 
    $('.box:nth-child(5)').delay(800).queue(function() {$(this).addClass('active').dequeue();}); 
    $('.box:nth-child(6)').delay(900).queue(function() {$(this).addClass('active').dequeue();}); 
}
    
if($('#ORDER').length){    
    $('#ORDER #mainCont').delay(600).queue(function() {$(this).addClass('active').dequeue();});
    
    $('#ORDER #mainCont ul li:nth-child(1)').delay(800).queue(function() {$(this).addClass('active').dequeue();});
    $('#ORDER #mainCont ul li:nth-child(2)').delay(900).queue(function() {$(this).addClass('active').dequeue();});
    $('#ORDER #mainCont ul li:nth-child(3)').delay(1000).queue(function() {$(this).addClass('active').dequeue();});    
    $('#ORDER #mainCont ul li:nth-child(4)').delay(1100).queue(function() {$(this).addClass('active').dequeue();});    
    $('#ORDER #mainCont ul li:nth-child(5)').delay(1200).queue(function() {$(this).addClass('active').dequeue();});    
    $('#ORDER #mainCont ul li:nth-child(6)').delay(1300).queue(function() {$(this).addClass('active').dequeue();});    
    $('#ORDER #mainCont ul li:nth-child(7)').delay(1400).queue(function() {$(this).addClass('active').dequeue();});    
}
    
});




function ScrollValue(){
     $(window).scroll(function () {
        var ScrTop = $(document).scrollTop();
        var h = window.innerHeight ? window.innerHeight: $(window).height();

        if (ScrTop >= h-50) {
            $('h1').addClass('active');
        }
        else if(ScrTop < h){
             $('h1').removeClass('active');
        }
    
    });
}

