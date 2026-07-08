import { createSlice } from '@reduxjs/toolkit';

const dummyMarketTrends = [
  { id: 'btc', name: 'Bitcoin', code: 'BTC', currentPrice: 64120, baselineChange: 2.15, priceHistory: [61000, 62400, 63100, 62800, 63900, 64120] },
  { id: 'eth', name: 'Ethereum', code: 'ETH', currentPrice: 3480, baselineChange: -1.04, priceHistory: [3590, 3540, 3490, 3410, 3440, 3480] },
  { id: 'sol', name: 'Solana', code: 'SOL', currentPrice: 142, baselineChange: 6.42, priceHistory: [128, 131, 134, 139, 138, 142] }
];

const cryptoSlice = createSlice({
  name: 'market',
  initialState: {
    assets: dummyMarketTrends,
    selectedAssetId: 'btc'
  },
  reducers: {
    updateActiveAsset: (state, action) => {
      state.selectedAssetId = action.payload;
    }
  }
});

export const { updateActiveAsset } = cryptoSlice.actions;
export default cryptoSlice.reducer;
