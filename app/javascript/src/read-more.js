import * as Readmore from "readmore-js";

const readmore_elements = [];

const ready = function () {
  readmore_elements = [
    new Readmore.default("#document .blacklight-author_ssim", {
      collapsedHeight: 25,
      lessLink: '<a href="#">View fewer authors</a>',
      moreLink: '<a href="#">View all authors</a>',
      blockCSS: "display: inline-block; width: auto;",
    }),
    new Readmore.default(".featured-searches .featured-search .description", {
      collapsedHeight: 0,
      lessLink: '<a href="#">Read less</a>',
      moreLink: '<a href="#">Read more</a>',
      embedCSS: "false",
    }),
  ];
};

// Turbo caches the DOM but doesn't cache event listeners. When the readmore
// elements are cached, they will be frozen in the hidden state without the
// handler code loaded to change them to visible. So we remove the readmore
// instances before caching
const teardown = function () {
  readmore_elements.forEach((instance) => {
    if (instance.elements) instance.destroy();
  });
  readmore_elements = [];
};

document.addEventListener("turbo:load", ready);
document.addEventListener("turbo:before-cache", teardown);
