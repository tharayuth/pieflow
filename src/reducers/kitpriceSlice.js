import { createSlice, current } from "@reduxjs/toolkit";

const priceDetail = {
  vol: undefined,
  unit: "u",
  amount: 1,
  price: undefined,
};

const product = {
  name: "",
  isCollapse: false,
  calValue: 0,
  calTxt: undefined,
  // higherText: "",
  priceDetail,
};

const compareTab = {
  title: "Tab",
  bestPrice: 0,
  calValuesSorted: [],
  products: [product, product],
};

const initialState = {
  selectingTab: 0,
  needSave: false,
  //   bestPrice: 0,
  //   calValues: [0, 0], //ค่าที่คำนวน unit ต่อ price แล้วของแต่ละ product
  compareTabs: [compareTab, compareTab],
};

const saveStateToLocal = (state) => {
  try {
    const serializedState = JSON.stringify(current(state));
    // console.log(serializedState);
    localStorage.setItem("save_state", serializedState);
  } catch (e) {
    // console.log("saveState Error", e);
  }
};

export const kitpriceSlice = createSlice({
  name: "kitprice",
  initialState,
  reducers: {
    // increment: (state) => {
    //     console.log(current(state)); //จะดูค่าใน state ต้องใช้ current(state)
    //     state.value += 1;
    // },
    setProductCalValue: (state, action) => {
      // set ค่า calValues ของ product แต่ละตัว
      const { tabIdx, idx, calValue } = action.payload;

      //   const tmp = [...state.compareTabs];
      //   tmp[idx] = calValue;

      state.compareTabs[tabIdx].products[idx].calValue = calValue;
      // if (!current(state).needSave) state.needSave = true;
    },

    setCalTxt: (state, action) => {
      const { tabIdx, idx, calTxt } = action.payload;
      state.compareTabs[tabIdx].products[idx].calTxt = calTxt;
    },

    setProductName: (state, action) => {
      const { tabIdx, idx, name } = action.payload;
      state.compareTabs[tabIdx].products[idx].name = name;
      if (!current(state).needSave) state.needSave = true;
    },
    calBestPrice: (state, action) => {
      const { tabIdx } = action.payload;

      let calValuesArray = [];
      current(state).compareTabs[tabIdx].products.map((product) => {
        calValuesArray.push(product.calValue);
      });

      let calValuesSorted = calValuesArray.sort((a, b) => b - a);

      calValuesSorted = calValuesSorted.filter((c) => {
        return c ? c : false;
      });
      state.compareTabs[tabIdx].calValuesSorted = calValuesSorted;
      // console.log("calValuesSorted", calValuesSorted);
      state.compareTabs[tabIdx].bestPrice = Math.max(...calValuesArray);
      // if (!current(state).needSave) state.needSave = true;
    },
    addProduct: (state, action) => {
      const { tabIdx } = action.payload;

      state.compareTabs[tabIdx].products = [
        ...state.compareTabs[tabIdx].products,
        product,
      ];
    },
    setProductIsCollapse: (state, action) => {
      const { tabIdx, idx, isCollapse } = action.payload;
      state.compareTabs[tabIdx].products[idx].isCollapse = isCollapse;

      // if (!current(state).needSave) state.needSave = true;
      saveStateToLocal(state);
      state.needSave = false;
    },

    clearProduct: (state, action) => {
      const { tabIdx, idx } = action.payload;
      state.compareTabs[tabIdx].products[idx] = { ...product };

      if (!current(state).needSave) state.needSave = true;
    },

    deleteProduct: (state, action) => {
      const { tabIdx, idx } = action.payload;
      let tmp = state.compareTabs[tabIdx].products;
      tmp.splice(idx, 1);

      state.compareTabs[tabIdx].products = tmp;

      saveStateToLocal(state);
      state.needSave = false;
    },

    setProductPriceDetail: (state, action) => {
      const { tabIdx, idx, priceDetailObj } = action.payload;
      state.compareTabs[tabIdx].products[idx].priceDetail = priceDetailObj;
      // console.log("products[idx]", state.compareTabs[tabIdx].products[idx]);

      if (!current(state).needSave) state.needSave = true;
    },

    selectTab: (state, action) => {
      const { tabIdx } = action.payload;
      state.selectingTab = tabIdx;
      // console.log("state.selectingTab", current(state).selectingTab);
    },

    setTabTitle: (state, action) => {
      const { tabIdx, tabTitle } = action.payload;
      state.compareTabs[tabIdx].title = tabTitle;

      if (!current(state).needSave) state.needSave = true;
    },

    clearTab: (state, action) => {
      const { tabIdx } = action.payload;
      const tabData = {
        ...compareTab,
        title: state.compareTabs[tabIdx].title,
      };
      state.compareTabs[tabIdx] = tabData;

      if (!current(state).needSave) state.needSave = true;
    },

    deleteTab: (state, action) => {
      const { tabIdx } = action.payload;
      let tmp = state.compareTabs;
      tmp.splice(tabIdx, 1);

      state.selectingTab = state.selectingTab - 1;
      state.compareTabs = tmp;

      if (!current(state).needSave) state.needSave = true;
    },

    addTab: (state, action) => {
      state.compareTabs = [
        ...state.compareTabs,
        {
          title: "Tab",
          bestPrice: 0,
          products: [product, product],
        },
      ];

      state.selectingTab = state.compareTabs.length - 1;
    },

    saveState: (state, action) => {
      saveStateToLocal(state);
      state.needSave = false;
    },

    loadState: (state, action) => {
      try {
        const serializedState = localStorage.getItem("save_state");
        state.selectingTab = 0;
        state.compareTabs = JSON.parse(serializedState).compareTabs;
        // console.log(JSON.parse(serializedState));
      } catch (e) {
        // console.log("loadState Error", e);
      }
    },
  },
});

export const getNeedSave = (state) => state.kitprice.needSave;
export const getCalValues = (state) => state.kitprice.calValues;
export const getBestPrice = (state) => state.kitprice.bestPrice;
export const getNumProduct = (state) => state.kitprice.numProduct;
export const getSelectingTab = (state) => state.kitprice.selectingTab;
export const getProductIsCollapse =
  ({ tabIdx, idx }) =>
  (state) =>
    state.kitprice.compareTabs[tabIdx].products[idx]?.isCollapse;

export const getCalTxt =
  ({ tabIdx, idx }) =>
  (state) =>
    state.kitprice.compareTabs[tabIdx].products[idx]?.calTxt;

export const getRank =
  ({ tabIdx, idx }) =>
  (state) => {
    const calValue = state.kitprice.compareTabs[tabIdx].products[idx].calValue;
    const rank =
      state.kitprice.compareTabs[tabIdx].calValuesSorted?.indexOf(calValue);
    return rank;
  };

export const {
  setNumProduct,
  setProductCalValue,
  setProductPriceDetail,
  setProductName,
  setProductIsCollapse,
  addProduct,
  calBestPrice,
  selectTab,
  addTab,
  setTabTitle,
  clearTab,
  clearProduct,
  saveState,
  loadState,
  deleteTab,
  setCalTxt,
  deleteProduct,
} = kitpriceSlice.actions;

// export const kitprice = kitpriceSlice.actions;
export default kitpriceSlice.reducer;
