// 示意图的当前选择。切换语言或页面时保留，只有 step 会在换页时归零。
export const state = {
  step: 0, // 详情页分步说明
  transferMode: 0, // TransToAny：0 极客版，1 默认版
  todoTheme: 0, // ToDoAnything 主题
  captureTool: 1, // CaptureAnything：0 打码，1 取字，2 长图，3 录屏
  captureTheme: 0, // CaptureAnything 截图库主题
};
