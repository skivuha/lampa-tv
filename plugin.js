"use strict";
(() => {
  // src/lampa.ts
  var buttonClass = "hdrezka-test-video";
  function install(host, source) {
    if (host.hdrezkaLampaTestVideoInstalled) return;
    host.hdrezkaLampaTestVideoInstalled = true;
    const { Listener } = host.Lampa;
    function play() {
      var _a, _b;
      const player = host.Lampa.Player;
      try {
        const { title, url } = source.getVideo();
        (_a = player.runas) == null ? void 0 : _a.call(player, "inner");
        player.play({ title, url, launch_player: "inner" });
      } catch (e) {
        host.Lampa.Noty.show("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0432\u0438\u0434\u0435\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.");
      } finally {
        (_b = player == null ? void 0 : player.runas) == null ? void 0 : _b.call(player, "");
      }
    }
    function addButton(event) {
      var _a, _b, _c;
      if (event.type !== "complite") return;
      const body = (_c = event.body) != null ? _c : (_b = (_a = event.object) == null ? void 0 : _a.activity) == null ? void 0 : _b.render();
      const row = body == null ? void 0 : body.find(".full-start-new__buttons, .full-start__buttons").first();
      if (!(row == null ? void 0 : row.length) || row.find("." + buttonClass).length) return;
      const button = host.$(
        '<div class="full-start__button selector ' + buttonClass + '"><svg aria-hidden="true"><use xlink:href="#sprite-play"></use></svg><span style="display:inline">\u0422\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0432\u0438\u0434\u0435\u043E</span></div>'
      );
      button.on("hover:enter", play);
      row.append(button);
    }
    let listening = false;
    function start() {
      if (listening) return;
      Listener.follow("full", addButton);
      listening = true;
    }
    if (host.appready) start();
    else Listener.follow("app", (event) => {
      if (event.type === "ready") start();
    });
  }

  // src/source.ts
  var testSource = {
    getVideo() {
      return {
        title: "Big Buck Bunny \u2014 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u0442\u0440\u0435\u0439\u043B\u0435\u0440",
        url: "https://media.w3.org/2010/05/bunny/trailer.mp4"
      };
    }
  };

  // src/plugin.ts
  install(window, testSource);
})();
