/* Applies the saved colour theme before the first paint. */
    (function () {
      try {
        var th = JSON.parse(localStorage.getItem('keste.theme'));
        if (th) document.documentElement.setAttribute('data-theme', th);
      } catch (e) {}
    })();
