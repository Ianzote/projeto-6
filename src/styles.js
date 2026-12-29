import styled, { createGlobalStyle } from 'styled-components';
import fundo from './assets/fundo.svg';

export const cores = { rosa: '#e66767', creme: '#fff8f2', bege: '#ffebd9', branco: '#ffffff' };

export const GlobalStyle = createGlobalStyle`
  * { margin: 0; padding: 0; box-sizing: border-box; font-family: Roboto, Arial, sans-serif; }
  body { background: ${cores.creme}; color: ${cores.rosa}; }
  a { color: inherit; text-decoration: none; }
  button { cursor: pointer; border: none; }
`;

export const Container = styled.div`
  max-width: 1024px; margin: 0 auto; padding: 0 16px;
`;

export const Header = styled.header`
  background-color: ${cores.bege}; background-image: radial-gradient(circle at 20px 20px, rgba(230,103,103,.35) 8px, transparent 9px), radial-gradient(circle at 90px 70px, rgba(230,103,103,.25) 12px, transparent 13px); background-size: 140px 110px; padding: 40px 0; text-align: center;
  .logo { height: 57px; margin-bottom: 40px; }
  p { font-size: 28px; font-weight: bold; max-width: 560px; margin: 0 auto; }
`;

export const HeaderInterno = styled.header`
  background-color: ${cores.bege}; background-image: radial-gradient(circle at 20px 20px, rgba(230,103,103,.35) 8px, transparent 9px), radial-gradient(circle at 90px 70px, rgba(230,103,103,.25) 12px, transparent 13px); background-size: 140px 110px; padding: 24px 0;
  .linha { display: flex; justify-content: space-between; align-items: center; font-weight: bold; }
  .logo { height: 57px; }
  button { background: transparent; color: ${cores.rosa}; font-weight: bold; font-size: 16px; }
`;

export const Grid = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 48px; padding: 56px 0;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

export const Card = styled.article`
  background: ${cores.branco}; border: 1px solid ${cores.rosa}; position: relative;
  img { width: 100%; height: 217px; object-fit: cover; display: block; }
  .conteudo { padding: 12px; }
  .topo { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  p { font-size: 14px; line-height: 22px; margin-bottom: 16px; }
`;

export const Tag = styled.span`
  background: ${cores.rosa}; color: ${cores.bege}; font-size: 12px; font-weight: bold;
  padding: 6px 8px; margin-left: 8px;
`;

export const Tags = styled.div`
  position: absolute; top: 16px; right: 16px;
`;

export const Botao = styled.button`
  background: ${cores.rosa}; color: ${cores.bege}; font-weight: bold;
  padding: 8px 12px; font-size: 14px; display: inline-block;
  &:disabled { opacity: .6; cursor: not-allowed; }
`;

export const Banner = styled.div`
  height: 280px; background-size: cover; background-position: center; position: relative; color: ${cores.branco};
  &::before { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,.5); }
  .conteudo { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 32px 16px; }
  h2 { font-size: 32px; }
`;

export const GridProdutos = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding: 56px 0;
  @media (max-width: 900px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

export const CardProduto = styled.article`
  background: ${cores.rosa}; color: ${cores.bege}; padding: 12px;
  img { width: 100%; height: 167px; object-fit: cover; display: block; }
  h3 { margin: 12px 0; }
  p { font-size: 14px; line-height: 22px; margin-bottom: 12px; }
  button { width: 100%; background: ${cores.bege}; color: ${cores.rosa}; font-weight: bold; padding: 8px; }
`;

export const Overlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,.7); display: flex;
  align-items: center; justify-content: center; z-index: 10; padding: 16px;
`;

export const Modal = styled.div`
  background: ${cores.rosa}; color: ${cores.branco}; max-width: 900px; width: 100%;
  padding: 32px; display: flex; gap: 24px; position: relative;
  img { width: 280px; height: 280px; object-fit: cover; }
  h3 { margin-bottom: 16px; }
  p { line-height: 22px; margin-bottom: 16px; }
  .fechar { position: absolute; top: 12px; right: 16px; background: transparent; color: ${cores.branco}; font-size: 20px; }
  button.adicionar { background: ${cores.bege}; color: ${cores.rosa}; font-weight: bold; padding: 8px 12px; }
  @media (max-width: 700px) { flex-direction: column; img { width: 100%; height: 200px; } }
`;

export const CarrinhoBox = styled.aside`
  position: fixed; top: 0; right: 0; height: 100%; width: 360px; max-width: 92vw;
  background: ${cores.rosa}; color: ${cores.bege}; z-index: 20; padding: 24px; overflow-y: auto;
  .item { background: ${cores.bege}; color: ${cores.rosa}; display: flex; gap: 12px; padding: 12px; margin-bottom: 16px; position: relative; }
  .item img { width: 80px; height: 80px; object-fit: cover; }
  .remover { position: absolute; right: 12px; bottom: 12px; background: transparent; color: ${cores.rosa}; font-size: 18px; }
  .total { display: flex; justify-content: space-between; font-weight: bold; margin: 24px 0 16px; }
  .continuar { width: 100%; background: ${cores.bege}; color: ${cores.rosa}; font-weight: bold; padding: 10px; }
  .fechar { background: transparent; color: ${cores.bege}; float: right; font-size: 20px; }
  label { display: block; font-size: 14px; font-weight: bold; margin: 16px 0 8px; }
  input { width: 100%; padding: 10px; border: none; background: ${cores.bege}; color: #333; }
  .linha { display: flex; gap: 16px; } .linha > div { flex: 1; }
  h3 { margin-bottom: 16px; }
  p { line-height: 22px; margin-bottom: 16px; }
`;

export const Footer = styled.footer`
  background-color: ${cores.bege}; background-image: radial-gradient(circle at 20px 20px, rgba(230,103,103,.35) 8px, transparent 9px), radial-gradient(circle at 90px 70px, rgba(230,103,103,.25) 12px, transparent 13px); background-size: 140px 110px; text-align: center; padding: 40px 16px; font-size: 12px;
  .logo { height: 57px; margin-bottom: 32px; }
  .sociais { display: flex; justify-content: center; gap: 8px; margin-bottom: 80px; }
  .sociais img { width: 24px; height: 24px; }
  p { max-width: 480px; margin: 0 auto; line-height: 16px; }
`;
