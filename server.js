// server.js - 终极版：通信中枢 + 数据资产沉淀
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const xlsx = require('xlsx');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// =========================================
// 1. 数据库初始化 (SQLite)
// =========================================
// 会在当前目录下自动生成一个 database.sqlite 文件来永久保存数据
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('[数据库] 连接失败:', err.message);
    } else {
        console.log('[数据库] SQLite 连接成功，数据资产受到保护');
        // 初始化数据表
        db.run(`CREATE TABLE IF NOT EXISTS fire_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            client_ip TEXT,
            create_time DATETIME DEFAULT (datetime('now', 'localtime'))
        )`);
    }
});

// =========================================
// 2. 静态文件托管
// =========================================
app.use(express.static(path.join(__dirname, 'public')));

// =========================================
// 3. WebSocket 核心通信逻辑 (UV 去重升级版)
// =========================================
wss.on('connection', (ws, req) => {
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    console.log(`[新连接接入] 客户端: ${clientIp}`);

    // 【升级】使用 DISTINCT client_ip 进行去重统计，获取真实的“独立参与人数”
    db.get(`SELECT COUNT(DISTINCT client_ip) AS total FROM fire_messages`, (err, row) => {
        const totalCount = row ? row.total : 0;
        
        db.all(`SELECT text FROM fire_messages ORDER BY id DESC LIMIT 50`, (err, rows) => {
            const history = rows ? rows.map(r => r.text) : [];
            
            ws.send(JSON.stringify({
                type: 'init_data',
                totalCount: totalCount,
                history: history
            }));
        });
    });

    ws.on('message', (messageAsString) => {
        try {
            const data = JSON.parse(messageAsString);
            if (data.type === 'ping') return;

            if (data.type === 'new_fire') {
                console.log(`[收到祈福] 文本: "${data.text}"`);
                
                const insertQuery = `INSERT INTO fire_messages (text, client_ip) VALUES (?, ?)`;
                db.run(insertQuery, [data.text, clientIp], function(err) {
                    if (err) {
                        console.error('[数据库] 写入失败:', err.message);
                        return;
                    }

                    // 【升级】写入成功后，再次查询最新的独立人数，并打包进广播数据中
                    db.get(`SELECT COUNT(DISTINCT client_ip) AS total FROM fire_messages`, (err, row) => {
                        data.totalCount = row ? row.total : 0; 
                        
                        wss.clients.forEach((client) => {
                            if (client !== ws && client.readyState === WebSocket.OPEN) {
                                client.send(JSON.stringify(data));
                            }
                        });
                    });
                });
            }
        } catch (error) {
            console.error('[数据解析错误] 收到的不是标准 JSON:', error);
        }
    });

    ws.on('close', () => {
        console.log(`[连接断开] 客户端: ${clientIp}`);
    });
});

// =========================================
// 4. 数据资产导出接口 (隐藏路由)
// =========================================
// 展览结束后，在浏览器访问 http://localhost:3000/export 即可下载 Excel
app.get('/export', (req, res) => {
    console.log('[导出请求] 正在生成 Excel 报表...');
    
    db.all(`SELECT id, text AS "祝福内容", client_ip AS "来源IP", create_time AS "发送时间" FROM fire_messages ORDER BY id DESC`, [], (err, rows) => {
        if (err) {
            res.status(500).send("数据库读取失败: " + err.message);
            return;
        }

        if (rows.length === 0) {
            res.send("<h1>当前数据库为空，没有数据可导出</h1>");
            return;
        }

        try {
            // 将 JSON 数据转化为 Excel 工作表
            const worksheet = xlsx.utils.json_to_sheet(rows);
            
            // 调整 Excel 列宽使其美观
            worksheet['!cols'] = [
                { wch: 8 },  // id
                { wch: 25 }, // 文本
                { wch: 18 }, // IP
                { wch: 22 }  // 时间
            ];

            const workbook = xlsx.utils.book_new();
            xlsx.utils.book_append_sheet(workbook, worksheet, "观众互动数据");

            // 生成文件并触发下载
            const fileName = `文字火焰互动数据备份_${new Date().getTime()}.xlsx`;
            const filePath = path.join(__dirname, fileName);
            
            xlsx.writeFile(workbook, filePath);

            res.download(filePath, fileName, (err) => {
                if (err) {
                    console.error('[导出错误] 文件传输失败:', err);
                }
                // 下载完毕后，删除服务器上的临时 Excel 文件，保持整洁
                fs.unlinkSync(filePath);
            });

        } catch (excelErr) {
            res.status(500).send("Excel 生成失败: " + excelErr.message);
        }
    });
});

// =========================================
// 5. 启动服务器监听
// =========================================
const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`=========================================`);
    console.log(`🔥 文字火焰全息交互服务器 (带数据库版) 已启动`);
    console.log(`👉 服务监听端口: ${PORT}`);
    console.log(`👉 展后导出报表: http://localhost:${PORT}/export`);
    console.log(`=========================================`);
});
