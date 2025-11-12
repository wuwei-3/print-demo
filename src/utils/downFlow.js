/*
 * @Description:
 * @Version: 2.0
 * @Autor: ydb
 * @Date: 2022-08-19 13:52:10
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2022-08-19 14:12:01
 */
import html2Canvas from "html2canvas";
import printJS from "print-js";
const downFtn = (
  element,
  { size, direction, documentTitle, top, bottom, left, right }
) => {
  const w = element.offsetWidth; // 获得该容器的宽
  const h = element.offsetHeight; // 获得该容器的高
  const canvas = document.createElement("canvas");
  canvas.width = w * 2; // 将画布宽&&高放大两倍
  canvas.height = h * 2;
  const scale = 2; // 数值和上面一样，数字越大越清晰
  const opts = {
    scale: scale,
    canvas: canvas,
    width: w,
    height: h,
    useCORS: true,
    allowTaint: true,
    background: "#FFF",
  };
  html2Canvas(element, {
    ...opts,
  }).then((canvas) => {
    const url = canvas.toDataURL("image/png");
    printJS({
      printable: url,
      documentTitle: documentTitle ? "这是我的自定义页眉标题" : "", //页眉
      type: "image",
      style: `
          /* 确保打印内容顶对齐，无顶部空白 */
          body {
            margin: 0;
            padding: 0;
          }
          /* 核心：控制纸张边距，避免默认边距触发空白页 portrait，landscape*/
          @page {
            size: ${size} ${direction};
            margin: ${top} ${right} ${bottom} ${left};
          }
        `,
    });
  });
};
export default downFtn;
