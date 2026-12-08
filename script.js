// 新着情報はこの配列を編集するだけで更新できます。
// 現行サイト（2026年12月確認）に掲載されている内容のみを使用しています。
const newsItems = [
  {
    date: "2016-08-22",
    label: "2016年8月22日",
    title: "建設業許可に解体工事業を追加取得",
    href: "http://kouun.co.jp/news/20160822.html",
  },
  {
    date: "2015-04-01",
    label: "2015年4月1日",
    title: "株式会社千葉工運　吸収合併のお知らせ",
    href: "http://kouun.co.jp/news/20150401.html",
  },
  {
    date: "2014-12-28",
    label: "2014年12月28日",
    title: "ホームページOPENいたしました。",
    href: "",
  },
];

const newsList = document.querySelector("#news-list");

if (newsList) {
  const fragment = document.createDocumentFragment();

  newsItems.forEach((item) => {
    const row = document.createElement(item.href ? "a" : "div");
    row.className = "news-item";

    if (item.href) {
      row.href = item.href;
    }

    const time = document.createElement("time");
    time.dateTime = item.date;
    time.textContent = item.label;

    const title = document.createElement("span");
    title.textContent = item.title;

    row.append(time, title);
    fragment.append(row);
  });

  newsList.append(fragment);
}

const menuButton = document.querySelector(".menu-button");
const globalNav = document.querySelector(".global-nav");

if (menuButton && globalNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    globalNav.classList.toggle("is-open", !isOpen);
  });

  globalNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      globalNav.classList.remove("is-open");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) {
      menuButton.setAttribute("aria-expanded", "false");
      globalNav.classList.remove("is-open");
    }
  });
}
