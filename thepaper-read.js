// 澎湃新闻早晚报已读标记
// 适用于 Loon
// 自动保存已读状态，尝试修改标题颜色

const MODE = "prefix";
const READ_COLOR = "#AAAAAA";
const STORE_KEY = "thepaper_read_nodes";

function main() {
    const url = $request.url;

    if (!$response.body) {
        return $done({});
    }

    const data = JSON.parse($response.body);

    let readList = JSON.parse(
        $persistentStore.read(STORE_KEY) || "[]"
    );

    const readSet = new Set(readList.map(String));

    // 记录已读早晚报
    if (url.includes("/getMeDetails")) {
        const nodeId =
            data.data?.specialInfo?.nodeId;

        if (nodeId) {
            readSet.add(String(nodeId));

            $persistentStore.write(
                JSON.stringify([...readSet]),
                STORE_KEY
            );

            console.log(
                "[澎湃已读] 已记录：" + nodeId
            );
        }

        return $done({});
    }

    // 修改早晚报日历
    if (url.includes("/morningEveningCalendar")) {
        const calendar = data.data?.calendar;

        if (!Array.isArray(calendar)) {
            return $done({});
        }

        let count = 0;

        for (const day of calendar) {
            if (!Array.isArray(day.nodeList)) {
                continue;
            }

            for (const node of day.nodeList) {
                if (
                    readSet.has(String(node.nodeId)) &&
                    typeof node.name === "string"
                ) {
                    if (MODE === "html") {
                        node.name =
                            '<font color="' +
                            READ_COLOR +
                            '">' +
                            node.name +
                            "</font>";
                    } else if (MODE === "prefix") {
                        node.name = "✓ " + node.name;
                    }

                    count++;
                }
            }
        }

        console.log(
            "[澎湃已读] 已标记 " + count + " 期"
        );

        return $done({
            body: JSON.stringify(data)
        });
    }

    return $done({});
}

try {
    main();
} catch (e) {
    console.log("[澎湃已读] 错误：" + e.message);
    $done({});
}
