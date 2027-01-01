import { input, select } from "@inquirer/prompts";
import fs from "fs";
import path from "path";
import { isFileNameSafe } from "./utils.js";

function getProjectFullPath(fileName) {
  return path.join("./src/content/projects", `${fileName}.yaml`);
}

const fileName = await input({
  message: "请输入文件名称",
  validate: (value) => {
    if (!isFileNameSafe(value)) {
      return "文件名只能包含字母、数字和连字符";
    }
    const fullPath = getProjectFullPath(value);
    if (fs.existsSync(fullPath)) {
      return `${fullPath} 已存在`;
    }
    return true;
  },
});

const title = await input({
  message: "请输入项目名称",
});
const description = await input({
  message: "请输入项目描述",
});
const link = await input({
  message: "请输入项目地址",
});

const mediaType = await select({
  message: "选择缩略图类型",
  choices: [
    { name: "图片 (Image)", value: "image" },
    { name: "视频 (Video)", value: "video" }
  ]
});

const mediaPath = await input({
  message: mediaType === "image"
    ? "请输入预览图片相对路径（例如 ../../assets/projects/example.png）"
    : "请输入预览视频地址",
});

const poster = mediaType === "video"
  ? await input({
      message: "请输入视频封面地址（例如 /example-poster.webp）",
      required: true,
    })
  : undefined;

const highlighted = await select({
  message: "是否设为精选项目?",
  choices: [
    { name: "否", value: false },
    { name: "是", value: true }
  ]
});

let content = `title: ${title}
description: ${description}
link: ${link}
${mediaType}: ${mediaPath}
${poster ? `poster: ${poster}\n` : ""}highlighted: ${highlighted}
dateAdded: ${new Date().toISOString().slice(0, 10)}
`;

const fullPath = getProjectFullPath(fileName);
fs.writeFileSync(fullPath, content);
console.log(`${fullPath} 创建成功`);
