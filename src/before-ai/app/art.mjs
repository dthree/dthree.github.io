// How a card looks: the one place it is laid out and drawn.
// The page draws with it on a canvas; the site's server (server/before-ai.mjs) uses the same
// file against an SVG surface for link previews.
//
// 1200×630 is the link-preview shape, and X shows it uncropped in the feed. A phone shows it about
// 345px wide, so nothing is set smaller than 26px. The only colour comes from the sites themselves:
// their marks, Stack Overflow's medals and GitHub's own graph.

import { ranked } from "./ranks.mjs";

// each site as the card shows it, in the card's order. `toDate` is the wording when the number is today's total
// rather than the total from before ChatGPT. `steps` are where a number becomes sort of awesome, a big deal and
// legendary. They pick the big number on a card of five or seven, and the title on the portrait card
export const MARKS = {
  github: {
    row: "GitHub stars", title: "stars", steps: [100, 1000, 10000], toDate: "stars to date",
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  stackoverflow: {
    row: "Stack Overflow rep", title: "reputation", steps: [1000, 10000, 100000], toDate: "reputation to date", color: "#f48024",
    icon: "M15.725 0l-1.72 1.277 6.39 8.588 1.716-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.702 4.517.904-1.94-9.701-4.517zm-1.85 4.86l-.44 2.093 10.473 2.201.44-2.092-10.473-2.203zM1.89 15.47V24h19.19v-8.53h-2.133v6.397H4.021v-6.396H1.89zm4.265 2.133v2.13h10.66v-2.13H6.154Z",
  },
  npm: {
    row: "npm downloads", title: "downloads", steps: [100000, 10000000, 1000000000], registry: true, color: "#cb3837",
    icon: "M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z",
  },
  leetcode: {
    row: "LeetCode solved", title: "problems solved", steps: [100, 500, 1500], toDate: "solved to date", color: "#ffa116",
    icon: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
  },
  hackernews: {
    row: "Hacker News karma", title: "karma", steps: [500, 5000, 50000], toDate: "karma to date", color: "#ff6600",
    icon: "M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z",
  },
  typing: {
    row: "Typing speed", title: "words per minute", steps: [80, 110, Infinity], color: "#e2b714",
    icon: "M3.5 5A3.5 3.5 0 0 0 0 8.5v7A3.5 3.5 0 0 0 3.5 19h17a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 20.5 5zM4 8h2v2H4zM8 8h2v2H8zM12 8h2v2h-2zM16 8h4v2h-4zM4 14h2v2H4zM8 14h8v2H8zM18 14h2v2h-2z",
  },
  pypi: {
    row: "PyPI downloads", title: "downloads", steps: [100000, 10000000, 1000000000], color: "#3775a9", registry: true,
    icon: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z",
  },
  docker: {
    row: "Docker pulls", title: "pulls", steps: [100000, 10000000, 1000000000], toDate: "pulls to date", color: "#2496ed", registry: true,
    icon: "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z",
  },
  crates: {
    row: "crates.io downloads", title: "downloads", steps: [100000, 5000000, 100000000], toDate: "downloads to date", registry: true,
    icon: "M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z",
  },
  gems: {
    row: "RubyGems downloads", title: "downloads", steps: [100000, 5000000, 100000000], color: "#e9573f", registry: true,
    icon: "M7.81 7.9l-2.97 2.95 7.19 7.18 2.96-2.95 4.22-4.23-2.96-2.96v-.01H7.8zM12 0L1.53 6v12L12 24l10.47-6V6L12 0zm8.47 16.85L12 21.73l-8.47-4.88V7.12L12 2.24l8.47 4.88v9.73z",
  },
  dribbble: {
    row: "Dribbble followers", title: "followers", steps: [500, 5000, 50000], color: "#ea4c89",
    icon: "M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z",
  },
  codepen: {
    row: "CodePen hearts", title: "hearts", steps: [100, 1000, 10000],
    icon: "M18.144 13.067v-2.134L16.55 12zm1.276 1.194a.628.628 0 01-.006.083l-.005.028-.011.053-.01.031c-.005.016-.01.031-.017.047l-.014.03a.78.78 0 01-.021.043l-.019.03a.57.57 0 01-.08.1l-.026.025a.602.602 0 01-.036.03l-.029.022-.01.008-6.782 4.522a.637.637 0 01-.708 0L4.864 14.79l-.01-.008a.599.599 0 01-.065-.052l-.026-.025-.032-.034-.021-.028a.588.588 0 01-.067-.11l-.014-.031a.644.644 0 01-.017-.047l-.01-.03c-.004-.018-.008-.036-.01-.054l-.006-.028a.628.628 0 01-.006-.083V9.739c0-.028.002-.055.006-.083l.005-.027.011-.054.01-.03a.574.574 0 01.12-.217l.031-.034.026-.025a.62.62 0 01.065-.052l.01-.008 6.782-4.521a.638.638 0 01.708 0l6.782 4.521.01.008.03.022.035.03c.01.008.017.016.026.025a.545.545 0 01.08.1l.019.03a.633.633 0 01.021.043l.014.03c.007.016.012.032.017.047l.01.031c.004.018.008.036.01.054l.006.027a.619.619 0 01.006.083zM12 0C5.373 0 0 5.372 0 12 0 18.627 5.373 24 12 24c6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12m0 10.492L9.745 12 12 13.51 14.255 12zm.638 4.124v2.975l4.996-3.33-2.232-1.493zm-6.272-.356l4.996 3.33v-2.974l-2.764-1.849zm11.268-4.52l-4.996-3.33v2.974l2.764 1.85zm-6.272-.356V6.41L6.366 9.74l2.232 1.493zm-5.506 1.549v2.134L7.45 12Z",
  },
};

export const W = 1200, H = 630;
const M = 60, INNER = W - 2 * M;
const ADDRESS = "dthree.me/before-ai";
const FONT = 'Geist, "Helvetica Neue", Arial, sans-serif';
const MEDALS = ["#e6ad00", "#9a9ea4", "#b97a48"];
const THEMES = {
  light: { ground: "#ffffff", ink: "#0c0d0f", muted: "#63666c", graph: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"] },
  dark: { ground: "#0f1012", ink: "#f5f5f3", muted: "#94969c", graph: ["#1d1f22", "#0e4429", "#006d32", "#26a641", "#39d353"] },
};
const CAP_HEIGHT = 0.71, COMMA = 0.17; // of Geist's figures: how tall they stand, how far a comma hangs
const GRAPH = { pitch: INNER / 53 + 0.07, gap: 4 };
GRAPH.height = GRAPH.pitch * 7 - GRAPH.gap;

const full = (n) => Math.round(n).toLocaleString("en-US");
const compact = (n) => {
  const [div, suffix] = n >= 1e12 ? [1e12, "T"] : n >= 1e9 ? [1e9, "B"] : [1e6, "M"];
  const v = n / div, places = v >= 100 ? 1 : v >= 10 ? 10 : 100; // three figures, never rounded up
  return `${Math.floor(v * places) / places}${suffix}`;
};
// a year is a figure too, but never "2,008"
export const show = (stat, n, short) => (stat.year ? String(Math.round(n)) : short && n >= 1e6 ? compact(n) : full(n));

const setFont = (ctx, size, weight = 600, tracking = 0) => {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.letterSpacing = `${tracking * size}px`;
};
const figures = (ctx, size) => setFont(ctx, size, 600, -0.05);
// tracking adds a trailing gap after the last letter; leave it out of every measurement
const widthOf = (ctx, str, size, tracking) => ctx.measureText(str).width - tracking * size;

// ── labels: the site's mark, then words and/or medals ───────────────────
const labelParts = (ctx, stat, size, roomy) => {
  setFont(ctx, size, 500, -0.01);
  const marks = stat.marks ?? [stat];
  const parts = marks.map((m, i) => ({ kind: "mark", icon: m.icon, color: m.color, w: size * 1.02, after: size * (i < marks.length - 1 ? 0.24 : 0.36) }));
  // on the ranked card the rank follows the word, in ink, and Stack Overflow's medals give way to it
  if (!stat.medals || roomy || stat.top) parts.push({ kind: "word", str: stat.title, w: ctx.measureText(stat.title).width, after: size * (stat.top ? 0.42 : 0.8) });
  if (stat.top) {
    setFont(ctx, size, 600, -0.01);
    parts.push({ kind: "top", str: stat.top, w: ctx.measureText(stat.top).width, after: 0 });
    setFont(ctx, size, 500, -0.01);
  }
  (stat.top ? [] : stat.medals ?? []).forEach((n, i) => {
    if (!n) return;
    parts.push({ kind: "dot", color: MEDALS[i], w: size * 0.5, after: size * 0.24 });
    parts.push({ kind: "word", str: full(n), w: ctx.measureText(full(n)).width, after: size * 0.5 });
  });
  const width = parts.reduce((sum, p, i) => sum + p.w + (i < parts.length - 1 ? p.after : 0), 0);
  return { parts, width };
};

const drawLabel = (ctx, stat, x, y, size, roomy, theme, icon) => {
  let at = x;
  for (const p of labelParts(ctx, stat, size, roomy).parts) {
    if (p.kind === "mark") {
      ctx.save();
      ctx.translate(at, y - size * 0.355 - p.w / 2);
      ctx.scale(p.w / 24, p.w / 24);
      ctx.fillStyle = p.color ?? theme.ink;
      ctx.fill(icon(p.icon), "evenodd");
      ctx.restore();
    } else if (p.kind === "dot") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(at + p.w / 2, y - size * 0.34, p.w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === "top") {
      setFont(ctx, size, 600, -0.01);
      ctx.fillStyle = theme.ink;
      ctx.fillText(p.str, at, y);
      setFont(ctx, size, 500, -0.01);
    } else {
      ctx.fillStyle = theme.muted;
      ctx.fillText(p.str, at, y);
    }
    at += p.w + p.after;
  }
};

// ── layout: stats in, positions out ─────────────────────────────────────
// Three arrangements. With a few stats and no graph, each number gets its own full-width line.
// Otherwise they sit in columns, in rows that always reach both edges. Five can't do that evenly, so it has a
// layout of its own.
const ROWS = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 6: [3, 3], 8: [4, 4] };
const ROWS_OVER_GRAPH = { ...ROWS, 4: [4] };
const TOP = 122; // the title's space

// the largest size at which every number fits; millions shorten only when that buys real size
const fitFigures = (ctx, stats, room, cap, patience = 0.8) => {
  const at = (short) => {
    figures(ctx, 100);
    return Math.min(cap, (room / Math.max(...stats.map((s) => widthOf(ctx, show(s, s.value, short), 100, -0.05)))) * 100);
  };
  const long = at(false);
  return long >= cap * patience ? { size: long, short: false } : { size: at(true), short: true };
};

// one size for a whole row, except that a label with a string of marks shrinks alone instead of shrinking the rest
const fitLabel = (ctx, stats, room, cap, roomy) =>
  Math.min(cap, (room / Math.max(1, ...stats.filter((s) => !s.marks).map((s) => labelParts(ctx, s, 100, roomy).width))) * 100);
const ownLabel = (ctx, stat, room, label, roomy) => Math.min(label, (room / labelParts(ctx, stat, 100, roomy).width) * 100);

const lines = (ctx, stats) => {
  const n = stats.length, bottom = H - M + 2;
  const label = 38, widest = Math.max(...stats.map((s) => labelParts(ctx, s, label, false).width));
  const gap = n === 2 ? 56 : 42;
  const cap = (bottom - TOP - 34 - gap * (n - 1)) / n / CAP_HEIGHT;
  const { size, short } = fitFigures(ctx, stats, INNER - widest - 48, cap);
  const step = size * CAP_HEIGHT + gap;
  return stats.map((stat, i) => {
    const y = bottom - step * (n - 1 - i);
    return { stat, short, size, label, roomy: false, x: M, y, labelX: W - M - labelParts(ctx, stat, label, false).width, labelY: y };
  });
};

const columns = (ctx, stats, hasGraph) => {
  const n = stats.length, rows = (hasGraph ? ROWS_OVER_GRAPH : ROWS)[n];
  const bottom = hasGraph ? H - M - GRAPH.height - 36 : H - M;
  const space = bottom - TOP - (hasGraph ? 8 : 36);
  const between = hasGraph ? 24 : 40;
  const blocks = [];
  let used = 0;
  for (const count of rows) {
    const group = stats.slice(used, used + count);
    used += count;
    const width = INNER / count, roomy = count < 3;
    const label = fitLabel(ctx, group, width - (count === 4 ? 46 : 24), n === 1 ? 44 : count === 2 ? 34 : 31, roomy);
    const tail = label * 0.22;
    // the label clears the figures' hanging commas
    const rowCap = ((space - (rows.length - 1) * between) / rows.length - label * 1.08 - tail) / (CAP_HEIGHT + COMMA);
    const cap = !hasGraph ? rowCap : rows.length > 1 ? Math.min(88, rowCap) : rowCap * 0.9;
    const { size, short } = fitFigures(ctx, group, width - (count === 1 ? 0 : count === 2 ? 60 : 36), cap, n === 1 ? 0.4 : 0.8);
    blocks.push({ group, width, roomy, label, tail, size, short });
  }
  // an even grid reads as one table, so its rows share a size
  if (blocks.every((b) => b.group.length === blocks[0].group.length)) {
    const size = Math.min(...blocks.map((b) => b.size)), label = Math.min(...blocks.map((b) => b.label));
    for (const b of blocks) Object.assign(b, { size, label });
  }
  for (const b of blocks) {
    b.below = Math.max(b.label * 1.5, b.size * COMMA + b.label * 1.08);
    b.height = b.size * CAP_HEIGHT + b.below + b.tail;
  }
  const total = blocks.reduce((sum, b) => sum + b.height, 0);
  const gap = rows.length > 1 ? Math.min(hasGraph ? 34 : n === 8 ? 150 : 84, (space - total) / (rows.length - 1)) : 0;
  // with a graph the numbers float evenly between title and graph; without one they stand on the bottom margin
  let y = bottom - total - gap * (rows.length - 1);
  if (hasGraph) y -= (y - (TOP + 8)) / 2;
  const cells = [];
  for (const b of blocks) {
    b.group.forEach((stat, i) => {
      const x = M + b.width * i, base = y + b.size * CAP_HEIGHT;
      cells.push({ stat, short: b.short, size: b.size, label: ownLabel(ctx, stat, b.width - 20, b.label, b.roomy), roomy: b.roomy, x, y: base, labelX: x, labelY: base + b.below });
    });
    y += b.height + gap;
  }
  return cells;
};

// where the graph's years start: one under the numbers, or all of them filling a card without numbers
export const graphRows = (graph, alone) => {
  if (!graph) return [];
  if (!alone) return [{ weeks: graph.weeks, y: H - M - GRAPH.height }];
  const n = graph.years.length, gap = 16;
  const tall = n * GRAPH.height + (n - 1) * gap, top = TOP + (H - M - TOP - tall) * (n === 1 ? 0.5 : 1);
  return graph.years.map((weeks, i) => ({ weeks, y: top + i * (GRAPH.height + gap) }));
};

// past eight there is no readable room, so the package sites add up into one number under all their marks
const CROWD = 8;
const condense = (stats) => {
  const registries = stats.filter((s) => MARKS[s.key].registry);
  if (stats.length <= CROWD || registries.length < 2) return stats;
  const toDate = registries.some((s) => s.toDate);
  const sum = { key: registries[0].key, marks: registries, toDate, value: registries.reduce((n, s) => n + s.value, 0), title: toDate ? "downloads to date" : "downloads" };
  return stats.flatMap((s) => (s === registries[0] ? [sum] : registries.includes(s) ? [] : [s]));
};

// five or seven: the strongest number large, the others around it in an even block
const featured = (ctx, stats, hasGraph) => {
  const strength = (s) => (s.year ? 0 : s.value / MARKS[s.key].steps[1]);
  const star = stats.reduce((a, b) => (strength(b) > strength(a) ? b : a));
  const others = stats.filter((s) => s !== star);
  const below = (size, label) => Math.max(label * 1.5, size * COMMA + label * 1.08);
  const place = (stat, x, y, { size, short }, label, roomy, room) =>
    ({ stat, short, size, label: ownLabel(ctx, stat, room, label, roomy), roomy, x, y, labelX: x, labelY: y + below(size, label) });

  if (hasGraph || others.length === 6) {
    // beside it, in two columns (three when six must share the height with a graph); the big number stands on
    // the same line as the lowest row
    const across = hasGraph && others.length === 6 ? 3 : 2, down = others.length / across;
    const left = across === 3 ? 372 : 480, width = (INNER - left) / across, pitch = down === 3 ? 154 : 134;
    const label = fitLabel(ctx, others, width - (across === 3 ? 18 : 26), 29, false), starLabel = 34;
    const rest = fitFigures(ctx, others, width - (across === 3 ? 24 : 34), 88);
    const one = fitFigures(ctx, [star], left - (across === 3 ? 44 : 62), 210);
    const floor = (hasGraph ? H - M - GRAPH.height - 36 - 8 : H - M - label * 0.22) - below(rest.size, label);
    const slack = hasGraph ? Math.max(0, (floor - pitch * (down - 1) - rest.size * CAP_HEIGHT - TOP - 8) / 2) : 0;
    const base = floor - slack;
    return [place(star, M, base, one, starLabel, false, left - 34),
      ...others.map((s, i) => place(s, M + left + width * (i % across), base - pitch * (down - 1 - Math.floor(i / across)), rest, label, false, width - 16))];
  }
  // above them, with the whole width to itself
  const width = INNER / 4, label = fitLabel(ctx, others, width - 46, 29, false), starLabel = 42;
  const four = fitFigures(ctx, others, width - 36, 92);
  const base = H - M - below(four.size, label) - label * 0.22;
  const starFloor = base - four.size * CAP_HEIGHT - 58;
  const roomFor = (starFloor - TOP - 22 - starLabel * 1.3) / (CAP_HEIGHT + COMMA);
  const one = fitFigures(ctx, [star], INNER, roomFor, 0.6);
  return [place(star, M, starFloor - below(one.size, starLabel), one, starLabel, true, INNER),
    ...others.map((s, i) => place(s, M + width * i, base, four, label, false, width - 20))];
};

export const layout = (ctx, all, hasGraph) => {
  const stats = condense(all), n = stats.length;
  if (!n) return [];
  if (n === 5 || n === 7) return featured(ctx, stats, hasGraph);
  return !hasGraph && (n === 2 || n === 3) ? lines(ctx, stats) : columns(ctx, stats, hasGraph);
};

// ── titles ──────────────────────────────────────────────────────────────
export const TITLES = ["Had potential", "Sort of awesome", "Kind of a big deal", "Legendary"];
const EDGES = [["#34363c", "#4a4d55"], ["#7d838e", "#c3c8d1"], ["#5aa9ff", "#9d8cff"], ["#b48cff", "#ff8fd0", "#ffc46b", "#b6f36b", "#6fd8ff"]];

// the best single number decides; three big deals together are legendary too. A join date is not an achievement
export const rank = (stats) => {
  const each = stats.filter((s) => !s.year).map((s) => MARKS[s.key].steps.filter((step) => s.value >= step).length);
  return each.filter((r) => r >= 2).length >= 3 ? 3 : Math.max(0, ...each);
};

const sweep = (ctx, colors, x0, y0, x1, y1) => {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  colors.forEach((c, i) => g.addColorStop(colors.length > 1 ? i / (colors.length - 1) : 0, c));
  return g;
};
const slab = (ctx, x, y, w, h, r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); };


// ── drawing ─────────────────────────────────────────────────────────────
// `icon` turns an SVG path into whatever this surface fills: a Path2D in browsers
export const paint = (ctx, scene, icon) => {
  if (scene.format === "portrait") return portrait(ctx, scene, icon);
  const theme = THEMES[scene.theme];
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.fillStyle = theme.ground;
  ctx.fillRect(0, 0, W, H);

  setFont(ctx, 27, 500, 0);
  const address = ctx.measureText(ADDRESS).width;
  ctx.fillStyle = theme.muted;
  ctx.fillText(ADDRESS, W - M - address, 88);

  // the name in ink, the rest quieter; a long name shrinks to keep clear of the address
  const { who, rest } = scene.title, badge = scene.tier === null ? "" : TITLES[scene.tier];
  const BADGE = { size: 25, pad: 15, height: 42, gap: 20 };
  setFont(ctx, BADGE.size, 600, -0.015);
  const badgeWidth = badge ? ctx.measureText(badge).width + 2 * BADGE.pad : 0;
  let size = 46;
  setFont(ctx, size, 600, -0.03);
  const wide = ctx.measureText(who + rest).width, room = INNER - address - 40 - (badge ? badgeWidth + BADGE.gap : 0);
  if (wide > room) { size *= room / wide; setFont(ctx, size, 600, -0.03); }
  ctx.fillStyle = theme.ink;
  ctx.fillText(who, M, 88);
  const after = M + ctx.measureText(who).width;
  ctx.fillStyle = theme.muted;
  ctx.fillText(rest, after, 88);
  if (badge) {
    const x = after + ctx.measureText(rest).width + BADGE.gap, y = 88 - size * 0.355 - BADGE.height / 2;
    slab(ctx, x, y, badgeWidth, BADGE.height, 12, sweep(ctx, EDGES[scene.tier], x, y, x + badgeWidth, y));
    setFont(ctx, BADGE.size, 600, -0.015);
    ctx.fillStyle = scene.tier === 0 ? "#d4d6db" : "#0c0d0f";
    ctx.fillText(badge, x + BADGE.pad, y + BADGE.height / 2 + BADGE.size * 0.355);
  }

  for (const { weeks, y: top, alpha } of scene.graphs) {
    const side = GRAPH.pitch - GRAPH.gap;
    ctx.globalAlpha = alpha;
    weeks.forEach((week, w) => week.forEach((level, d) => {
      if (level === null) return;
      ctx.fillStyle = theme.graph[level];
      ctx.beginPath();
      ctx.roundRect(M + w * GRAPH.pitch, top + d * GRAPH.pitch, side, side, 3);
      ctx.fill();
    }));
  }

  for (const c of scene.cells) {
    ctx.globalAlpha = c.alpha;
    figures(ctx, c.size);
    ctx.fillStyle = theme.ink;
    // each figure carries its own space on the left; set the ink itself on the margin
    const bearing = ctx.measureText(show(c.stat, c.stat.value, c.short)).actualBoundingBoxLeft;
    ctx.fillText(show(c.stat, c.value, c.short), c.x + bearing, c.y);
    drawLabel(ctx, c.stat, c.labelX, c.labelY, c.label, c.roomy, theme, icon);
  }
  ctx.globalAlpha = 1;
};


// ── the portrait card ───────────────────────────────────────────────────
// The same 1200×630 picture, with the slogan on the left and the stats as a tilted collectible on the right.
const LINES = [
  ["Was about to get really good at this.", "Then, November 2022."],
  ["Read the docs.", "Some of them twice."],
  ["Knew the answer without asking.", "Had the tabs open to prove it."],
  ["Wrote code by hand, for strangers.", "Believed the points mattered."],
];

// the busiest half of the year: a whole one is too fine to read at this size
const HALF = 27;
const busiestHalf = (weeks) => {
  const sums = weeks.map((w) => w.reduce((a, b) => a + (b ?? 0), 0));
  let best = 0, start = 0;
  for (let i = 0; i + HALF <= weeks.length; i++) {
    const sum = sums.slice(i, i + HALF).reduce((a, b) => a + b, 0);
    if (sum >= best) { best = sum; start = i; }
  }
  return weeks.slice(start, start + HALF);
};

// `grown` runs 0 to 1 while the card arrives: it counts the numbers up and leans the card over
const portrait = (ctx, { title, theme: name, stats: all, graph, ghost, titled: wanted = true, grown = 1 }, icon) => {
  const theme = THEMES[name], stats = condense(all), titled = wanted && !ghost && stats.length > 0, dark = name === "dark";
  const tier = titled ? rank(all) : 0;
  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.fillStyle = theme.ground;
  ctx.fillRect(0, 0, W, H);

  setFont(ctx, 74, 600, -0.045);
  [["Before AI, some", theme.ink], ["of us ", theme.ink, "used to be", theme.muted], ["really cool", theme.ink]].forEach((line, i) => {
    let x = M;
    for (let p = 0; p < line.length; p += 2) {
      ctx.fillStyle = line[p + 1];
      ctx.fillText(line[p], x, 226 + i * 82);
      x += ctx.measureText(line[p]).width;
    }
  });
  setFont(ctx, 29, 500, -0.01);
  ctx.fillStyle = theme.muted;
  ctx.fillText(ADDRESS, M, 226 + 2 * 82 + 74);

  // the card: as large as fits whole once it leans
  const w = 492, h = 580, edge = 9, pad = 36, inner = w - 2 * pad;
  ctx.save();
  ctx.translate(W - 310, H / 2);
  ctx.rotate(0.065 * grown);
  ctx.translate(-w / 2, -h / 2);
  slab(ctx, 0, 0, w, h, 34, sweep(ctx, EDGES[tier], 0, 0, w, h));
  slab(ctx, edge, edge, w - 2 * edge, h - 2 * edge, 26, dark ? "#131417" : "#ffffff");

  const who = title.who === "Me," ? "Me" : title.who;
  let size = 46;
  setFont(ctx, size, 600, -0.035);
  const wide = ctx.measureText(who).width;
  if (wide > inner) { size *= inner / wide; setFont(ctx, size, 600, -0.035); }
  ctx.fillStyle = theme.ink;
  ctx.fillText(who, pad, 78);
  setFont(ctx, 26, 600, -0.015);
  ctx.fillStyle = !titled || tier === 0 ? theme.muted : sweep(ctx, tier === 1 && !dark ? ["#5d636d", "#8a909b"] : tier === 3 && !dark ? ["#8a4dff", "#e0459b", "#d98a00"] : EDGES[tier], pad, 0, pad + 260, 0);
  ctx.fillText(titled ? TITLES[tier] : "Before AI", pad, 113);

  let y = 138;
  if (graph) {
    const pitch = inner / HALF + 0.12, side = pitch - 3;
    // with no numbers beside them, every year the graph has fills the card
    const years = stats.length ? [graph.weeks] : graph.years;
    if (!stats.length) y += (h - 46 - y - years.length * (pitch * 7 + 18) + 18) / 2;
    for (const weeks of years) {
      busiestHalf(weeks).forEach((week, i) => week.forEach((level, d) => {
        if (level !== null) slab(ctx, pad + i * pitch, y + d * pitch, side, side, 2.5, theme.graph[level]);
      }));
      y += pitch * 7 + (stats.length ? 8 : 18);
    }
  }

  // the rows share what is left between here and the closing lines
  const floor = h - 92, few = stats.length < 3, rows = Math.min(few ? 400 : 84, (floor - y) / Math.max(1, stats.length));
  const label = Math.min(26, rows * 0.56), figure = Math.min(46, rows * 0.72);
  y += (floor - y - rows * stats.length) / 2;
  // one or two numbers have the room to be huge: the label sits above its number instead of beside it
  const huge = few ? Math.min(rows * 0.62, 150, ...stats.map((s) => { figures(ctx, 100); return (inner / widthOf(ctx, show(s, s.value, s.value >= 1e8), 100, -0.05)) * 100; })) : 0;
  stats.forEach((stat, i) => {
    const middle = few ? y + rows * (i + 0.5) - huge * CAP_HEIGHT / 2 - 12 : y + rows * (i + 0.5);
    if ((i || graph) && !few) { ctx.fillStyle = dark ? "#26282d" : "#e6e7ea"; ctx.fillRect(pad, y + rows * i, inner, 1.5); }
    const marks = stat.marks ?? [stat];
    let x = pad;
    for (const m of marks) {
      ctx.save();
      ctx.translate(x, middle - label / 2);
      ctx.scale(label / 24, label / 24);
      ctx.fillStyle = m.color ?? theme.ink;
      ctx.fill(icon(m.icon), "evenodd");
      ctx.restore();
      x += label * 1.24;
    }
    const short = stat.value >= 1e8 || (!few && stat.value >= 1e6 && figure > 34);
    const text = show(stat, stat.value * (stat.year ? 1 : 0.5 + grown / 2), short), size = few ? huge : figure;
    figures(ctx, size);
    const taken = few ? 0 : widthOf(ctx, show(stat, stat.value, short), figure, -0.05) + 18;
    ctx.fillStyle = theme.ink;
    if (few) ctx.fillText(text, pad + ctx.measureText(text).actualBoundingBoxLeft, middle + label * 0.9 + huge * CAP_HEIGHT + 6);
    else ctx.fillText(text, pad + inner - widthOf(ctx, text, figure, -0.05), middle + figure * CAP_HEIGHT / 2);

    const words = (stat.marks ? "Downloads" : stat.year ? "Joined Hacker News" : MARKS[stat.key].row) + (stat.toDate ? " to date" : "");
    x += label * 0.16;
    setFont(ctx, label, 500, -0.01);
    const squeeze = Math.min(1, (pad + inner - taken - x) / ctx.measureText(words).width);
    setFont(ctx, label * squeeze, 500, -0.01);
    ctx.fillStyle = theme.muted;
    ctx.fillText(words, x, middle + label * squeeze * 0.35);
  });

  setFont(ctx, 21, 500, -0.005);
  ctx.fillStyle = theme.muted;
  if (titled) LINES[tier].forEach((line, i) => ctx.fillText(line, pad, h - 60 + i * 27));
  ctx.restore();
};

// the whole card at rest, with nothing moving
export const still = (ctx, { stats, title, graph, theme, format, titled = true }) => format === "portrait" ? { format, stats, title, graph, theme, titled } : ({
  title, theme, tier: titled && stats.length ? rank(stats) : null,
  cells: layout(ctx, format === "ranked" ? ranked(stats) : stats, Boolean(graph)).map((c) => ({ ...c, value: c.stat.value, alpha: 1 })),
  graphs: graphRows(graph, !stats.length).map((g) => ({ ...g, alpha: 1 })),
});
