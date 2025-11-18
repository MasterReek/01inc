// JavaScript Document
new TWTR.Widget({
  version: 2,
  type: 'profile',
  rpp: 5,
  interval: 6000,
  width: 240,
  height: 300,
  theme: {
    shell: {
      background: '#ffffff',
      color: '#9e9e9e'
    },
    tweets: {
      background: '#ffffff',
      color: '#9c9c9c',
      links: '#eb6a07'
    }
  },
  features: {
    scrollbar: false,
    loop: false,
    live: true,
    hashtags: false,
    timestamp: true,
    avatars: false,
    behavior: 'all'
  }
}).render().setUser('reek').start();