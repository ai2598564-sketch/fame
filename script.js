{
  const make = (tag, props = {}, ...children) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children);
    return el;
  };

  const listen = id => `https://music.youtube.com/playlist?list=${encodeURIComponent(id)}`;

  document.getElementById("rosette").innerHTML = rosette();
  const links = document.getElementById("album-links");
  const main = document.getElementById("albums");

  for (const album of ALBUMS) {
    links.append(make("a", { href: `#${album.id}`, textContent: album.title }));

    const cover = make("span", { className: "cover" });
    if (album.image) cover.append(make("img", { src: album.image, alt: "" }));
    else cover.innerHTML = `<svg viewBox="0 0 400 400" aria-hidden="true">${ART[album.art]()}</svg>`;

    const sleeve = make("button", { className: "sleeve", type: "button" }, make("span", { className: "record" }), cover);
    sleeve.setAttribute("aria-label", `Slide out the ${album.title} record`);
    sleeve.setAttribute("aria-pressed", "false");
    sleeve.addEventListener("click", () => {
      const open = sleeve.getAttribute("aria-pressed") === "true";
      document.querySelectorAll(".sleeve").forEach(s => s.setAttribute("aria-pressed", "false"));
      sleeve.setAttribute("aria-pressed", String(!open));
    });

    const songs = make("ol", {}, ...album.songs.map(([song, artist]) =>
      make("li", {}, make("b", { textContent: song }), make("span", { textContent: artist }))));
    const notes = make("div", {},
      make("p", { className: "board", textContent: album.board }),
      make("h2", { textContent: album.title }),
      make("p", { textContent: album.text }),
      make("a", { className: "button", href: listen(album.playlist), target: "_blank", rel: "noopener", textContent: "Play on YouTube Music" }));

    const band = make("section", { id: album.id, className: "album" }, make("div", { className: "row" }, sleeve, notes, songs));
    band.style.cssText = `--bg:${album.bg};--ink:${album.ink};--label:${album.label}`;
    main.append(band);
  }

  document.getElementById("more-records").append(...MORE.map(record => {
    const link = make("a", { href: listen(record.playlist), target: "_blank", rel: "noopener" },
      make("span", { className: "disc" }, make("b", { textContent: record.title })),
      make("span", { textContent: `${record.count} songs` }));
    link.style.cssText = `--label:${record.label};--on:${record.ink}`;
    return make("li", {}, link);
  }));

  // Marks the album on screen in the bar.
  const spy = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const link = links.querySelector(`[href="#${entry.target.id}"]`);
      if (entry.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll(".album").forEach(band => spy.observe(band));
}
