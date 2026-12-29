import { createSlice } from '@reduxjs/toolkit';

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState: { itens: [], aberto: false },
  reducers: {
    adicionar: (state, action) => {
      if (!state.itens.find((item) => item.id === action.payload.id)) {
        state.itens.push(action.payload);
      }
      state.aberto = true;
    },
    remover: (state, action) => {
      state.itens = state.itens.filter((item) => item.id !== action.payload);
    },
    abrir: (state) => { state.aberto = true; },
    fechar: (state) => { state.aberto = false; },
    limpar: (state) => { state.itens = []; state.aberto = false; }
  }
});

export const { adicionar, remover, abrir, fechar, limpar } = carrinhoSlice.actions;
export default carrinhoSlice.reducer;
