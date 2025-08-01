const fs = require('fs');
const path = require('path');


// 读取文件并保留注释
function readFile(filePath) {
	console.log('readFile:',filePath)
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(data);
    });
  });
}

// 写入新的内容到文件
function writeFile(filePath, content) {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, content, 'utf8', (err) => {
      if (err) {
        reject(err);
        return;
      }
      resolve('文件写入成功！');
    });
  });
}

// 从文件中提取 JSON 数据部分
function extractJson(data) {
  // 查找JSON部分：从 "var $plugins =" 到 ";" 之间
  const jsonMatch = data.match(/var\s+\$plugins\s*=\s*(\[[\s\S]*?\]);/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[1]);
  }
  return null;
}

// 添加插件的函数，检查是否已存在
function addPlugins(plugins, newPlugins) {
  return newPlugins.forEach(function(newPlugin) {
    // 检查插件是否已经存在
    var exists = plugins.some(function(plugin) {
      return plugin.name === newPlugin.name;
    });

    // 如果插件不存在，添加到 plugins
    if (!exists) {
      plugins.push(newPlugin);
      console.log("add:",newPlugin.name)
    }
  });
}

// 主函数：读取文件、修改内容并写回
async function modifyPluginFile(gamePath, newPlugins) {
  const inputFilePath = path.join(gamePath, 'js', 'plugins.js');
  const outputFilePath = path.join(gamePath, 'js', 'plugins.js');

  try {
    // 读取原始文件内容
    let data = await readFile(inputFilePath);

    // 提取现有插件数据
    let plugins = extractJson(data);
    if (plugins === null) {
      throw new Error('无法从文件中提取插件数据');
    }

    // 添加新的插件
    addPlugins(plugins, newPlugins);

    // 创建最终的 JavaScript 内容
    const updatedContent = data.replace(
      /var\s+\$plugins\s*=\s*\[[\s\S]*?\];/,
      `var $plugins =\n${JSON.stringify(plugins, null, 2)};`
    );
	console.log('updatedContent:',updatedContent)
    // 写入修改后的内容到文件
    await writeFile(outputFilePath, updatedContent);
    console.log('文件更新成功！');
  } catch (err) {
    console.error('操作失败:', err);
  }
}


// 要添加的新插件
const newPlugins = [
  {
    "name": "UTA_MessageSkip",
    "status": true,
    "description": "特定キーを押す事でメッセージをスキップできるようにします。",
    "parameters": {
      "Skip Key": "control",
      "Show Trace": "false"
    }
  },
  {
    "name": "walk_speed",
    "status": true,
    "description": "walk_speed",
    "parameters": {}
  }
];

// 提示用户输入游戏路径
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('请输入 Game.exe 所在路径：', (gamePath) => {
console.log(gamePath)
  // 执行修改操作
  modifyPluginFile(gamePath, newPlugins)
    .finally(() => rl.close());
});
