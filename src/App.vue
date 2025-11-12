<template>
  <div id="app">
    <div class="p-main">
      <div class="n-title">打印测试</div>
      <div class="n-print">
        <div class="t-left">
          <div id="print">
            <a-table :columns="columns" :data-source="data" :pagination="false">
              <a slot="name" slot-scope="text">{{ text }}</a>
              <span slot="customTitle"><a-icon type="smile-o" /> Name</span>
              <span slot="tags" slot-scope="tags">
                <a-tag
                  v-for="tag in tags"
                  :key="tag"
                  :color="
                    tag === 'loser'
                      ? 'volcano'
                      : tag.length > 5
                      ? 'geekblue'
                      : 'green'
                  "
                >
                  {{ tag.toUpperCase() }}
                </a-tag>
              </span>
              <span slot="action" slot-scope="text, record">
                <a>Invite 一 {{ record.name }}</a>
                <a-divider type="vertical" />
                <a>Delete</a>
                <a-divider type="vertical" />
                <a class="ant-dropdown-link">
                  More actions <a-icon type="down" />
                </a>
              </span>
            </a-table>
            <div class="s-test">
              <h3>测试 1</h3>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
            </div>
            <div class="s-test">
              <h3>测试 2</h3>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
            </div>
            <div class="s-test">
              <h3>测试 3</h3>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
            </div>
            <div class="s-test">
              <h3>测试 4</h3>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
              <div class="t-div">
                <span>日期/时间</span><span>2025-11-06</span>
              </div>
            </div>
            <a-table :columns="columns" :data-source="data" :pagination="false">
              <a slot="name" slot-scope="text">{{ text }}</a>
              <span slot="customTitle"><a-icon type="smile-o" /> Name</span>
              <span slot="tags" slot-scope="tags">
                <a-tag
                  v-for="tag in tags"
                  :key="tag"
                  :color="
                    tag === 'loser'
                      ? 'volcano'
                      : tag.length > 5
                      ? 'geekblue'
                      : 'green'
                  "
                >
                  {{ tag.toUpperCase() }}
                </a-tag>
              </span>
              <span slot="action" slot-scope="text, record">
                <a>Invite 一 {{ record.name }}</a>
                <a-divider type="vertical" />
                <a>Delete</a>
                <a-divider type="vertical" />
                <a class="ant-dropdown-link">
                  More actions <a-icon type="down" />
                </a>
              </span>
            </a-table>
          </div>
        </div>
        <div class="t-right">
          <h3>打印设置</h3>
          <a-select v-model="printValue1" style="width: 100%">
            <a-select-option value="4">A4 </a-select-option>
            <a-select-option value="3"> A3 </a-select-option>
          </a-select>
          <div class="mt12">
            <h3>纸张方向</h3>
            <a-radio-group name="radioGroup" v-model="printValue2">
              <a-radio :value="1">横向</a-radio>
              <a-radio :value="2">纵向</a-radio>
            </a-radio-group>
          </div>
          <div class="mt12" style="overflow: auto">
            <h3>页边距</h3>
            <div class="s-margin">
              <span>上：</span
              ><a-input v-model="printValue3" style="width: 90px"></a-input>
            </div>
            <div class="s-margin">
              <span>下：</span
              ><a-input v-model="printValue4" style="width: 90px"></a-input>
            </div>
            <div class="s-margin mt12">
              <span>左：</span
              ><a-input v-model="printValue5" style="width: 90px"></a-input>
            </div>
            <div class="s-margin mt12">
              <span>右：</span
              ><a-input v-model="printValue6" style="width: 90px"></a-input>
            </div>
          </div>
          <div class="mt12">
            <h3>页眉/页脚</h3>
            <div>页眉：<a-switch v-model="printValue7" /></div>
            <div class="mt12">页脚：<a-switch v-model="printValue8" /></div>
          </div>
          <div class="s-btn">
            <a-button type="primary" @click="printFn" style="width: 100%"
              >打印</a-button
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
const columns = [
  {
    dataIndex: "name",
    key: "name",
    slots: { title: "customTitle" },
    scopedSlots: { customRender: "name" },
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "Tags",
    key: "tags",
    dataIndex: "tags",
    scopedSlots: { customRender: "tags" },
  },
];

const data = [
  {
    key: "1",
    name: "John Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
  },
  {
    key: "2",
    name: "Jim Green",
    age: 42,
    address: "London No. 1 Lake Park",
    tags: ["loser"],
  },
  {
    key: "3",
    name: "Joe Black",
    age: 32,
    address: "Sidney No. 1 Lake Park",
    tags: ["cool", "teacher"],
  },
  {
    key: "4",
    name: "John Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
  },
  {
    key: "5",
    name: "Jim Green",
    age: 42,
    address: "London No. 1 Lake Park",
    tags: ["loser"],
  },
  {
    key: "6",
    name: "Joe Black",
    age: 32,
    address: "Sidney No. 1 Lake Park",
    tags: ["cool", "teacher"],
  },
];
import downFlow from "./utils/downFlow";
export default {
  data() {
    return {
      printValue1: "4",
      printValue2: 2,
      printValue3: "20",
      printValue4: "20",
      printValue5: "20",
      printValue6: "20",
      printValue7: false,
      printValue8: false,
      data,
      columns,
    };
  },
  methods: {
    //打印
    printFn() {
      const element = document.getElementById("print");
      if (element) {
        let params = {
          size: this.printValue1 == "4" ? "A4" : "A3",
          direction: this.printValue2 == 1 ? "landscape" : "portrait",
          documentTitle: this.printValue7,
          top: this.printValue3 + "mm",
          bottom: this.printValue4 + "mm",
          left: this.printValue5 + "mm",
          right: this.printValue6 + "mm",
        };
        downFlow(element, params);
      } else {
        this.$message.error("打印元素未找到");
      }
    },
  },
};
</script>

<style lang="less">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  width: 1000px;
  margin: 0 auto;
  height: 100%;
  background: #e4e5e8;
  .mt12 {
    margin-top: 20px;
  }
  .p-main {
    background: #fff;
    height: 100%;
    .n-title {
      padding: 20px 0;
      text-align: center;
      font-size: 20px;
      font-weight: bold;
      border-bottom: 1px solid #e8e8e8;
    }
    .n-print {
      display: flex;
      height: calc(100% - 80px);
      .t-right {
        width: 300px;
        padding: 20px;
        position: relative;
        .s-margin {
          display: flex;
          align-items: center;
          float: left;
          span {
            padding: 0 4px;
          }
        }
        .s-btn {
          position: absolute;
          bottom: 0;
          bottom: 20px;
          width: 260px;
        }
      }
      .t-left {
        flex: 1;
        padding: 20px;
        overflow: auto;
        .s-test {
          margin-top: 12px;
          .t-div {
            padding: 12px 0;
            display: flex;
            border-bottom: 1px solid #f1f1f1;
            span {
              margin-right: 20px;
            }
          }
        }
      }
    }
  }
}
body,
html {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  background: #e7e8eb !important;
}
</style>
