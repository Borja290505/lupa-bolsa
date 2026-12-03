/* Cartera inicial: capturas de MyInvestor del 02/12/2026 (18:50); XRP de Revolut y
 * saldo de las cuentas de MyInvestor del 03/12/2026 (17:24).
 *
 * ref.valor  → lo que mostraba MyInvestor ese día
 * invertido  → valor − ganancia/pérdida que mostraba MyInvestor en cada posición
 * referencia → ETF que cotiza en directo en euros y sigue el mismo índice que el fondo
 *              (en la acción, su propio ticker)
 * ref.base   → día cuyo cierre de la referencia corresponde a ese valor. Los fondos publican
 *              su valor liquidativo con un día de retraso, así que se anclan al 01/12;
 *              la acción, al cierre del propio 02/12.
 *
 * «semilla» identifica esta versión: si la cartera guardada en el servidor es de otra versión,
 * se sustituye por esta al abrir la app. Cámbiala solo cuando quieras reemplazar la cartera entera.
 * Si subes el proyecto a GitHub, que el repositorio sea privado.
 */
const FUNDS_REF = { fecha: '2026-12-02', base: '2026-12-01' };
const AUTO = 'Cartera automatizada';

export default {
  version: 1,
  semilla: '2026-12-03',
  actualizado: '2026-12-02T17:50:00.000Z',
  posiciones: [
    {
      id: 'fidelity-sp500', nombre: 'Fidelity S&P 500 Index', oficial: 'Fidelity S&P 500 Index Fund P-ACC-EUR',
      tipo: 'fondo', grupo: AUTO, isin: 'IE00BYX5MX67', indice: 'S&P 500',
      referencia: 'SXR8.DE', ref: { valor: 64.64, ...FUNDS_REF }, invertido: 64.51,
    },
    {
      id: 'vanguard-us-gov', nombre: 'Vanguard US Government Bond', oficial: 'Vanguard U.S. Government Bond Index Fund EUR Hedged',
      tipo: 'fondo', grupo: AUTO, isin: '', indice: 'Bonos del Tesoro de EE. UU. en euros',
      referencia: 'IBB1.DE', ref: { valor: 21.99, ...FUNDS_REF }, invertido: 22.01,
    },
    {
      id: 'vanguard-20y-euro', nombre: 'Vanguard 20+ Year Euro Treasury', oficial: 'Vanguard 20+ Year Euro Treasury Index Fund EUR Acc',
      tipo: 'fondo', grupo: AUTO, isin: 'IE00B246KL88', indice: 'Bonos del Estado a más de 20 años (euro)',
      referencia: 'IBCL.DE', ref: { valor: 19.00, ...FUNDS_REF }, invertido: 19.04,
    },
    {
      id: 'gs-global-enhanced', nombre: 'Goldman Sachs Global Enhanced', oficial: 'Goldman Sachs Global Enhanced Index Sustainable Equity I Cap EUR',
      tipo: 'fondo', grupo: AUTO, isin: '', indice: 'Mundial desarrollado (sostenible)',
      referencia: 'EUNL.DE', ref: { valor: 16.01, ...FUNDS_REF }, invertido: 16.01,
    },
    {
      id: 'fidelity-europe', nombre: 'Fidelity MSCI Europe', oficial: 'Fidelity MSCI Europe Index Fund P-ACC-EUR',
      tipo: 'fondo', grupo: AUTO, isin: 'IE00BYX5MD61', indice: 'MSCI Europe',
      referencia: 'EUNK.DE', ref: { valor: 13.71, ...FUNDS_REF }, invertido: 13.67,
    },
    {
      id: 'ishares-em', nombre: 'iShares Emerging Markets', oficial: 'iShares Emerging Markets Index Fund (IE) D Acc EUR',
      tipo: 'fondo', grupo: AUTO, isin: '', indice: 'MSCI Emerging Markets',
      referencia: 'EUNM.DE', ref: { valor: 4.55, ...FUNDS_REF }, invertido: 4.56,
    },
    {
      id: 'fidelity-japan', nombre: 'Fidelity MSCI Japan', oficial: 'Fidelity MSCI Japan Index Fund P-ACC-EUR',
      tipo: 'fondo', grupo: AUTO, isin: 'IE00BYX5N771', indice: 'MSCI Japan',
      referencia: 'EUNN.DE', ref: { valor: 3.79, ...FUNDS_REF }, invertido: 3.79,
    },
    {
      id: 'vanguard-us', nombre: 'Vanguard US Equity Index', oficial: 'Vanguard U.S. 500 Stock Index Fund EUR Hedged Acc',
      tipo: 'fondo', grupo: AUTO, isin: 'IE00B1G3DH73', indice: 'S&P 500 con cobertura a euros',
      referencia: 'IBCF.DE', ref: { valor: 3.04, ...FUNDS_REF }, invertido: 3.04,
    },
    {
      id: 'efectivo-automatizada', nombre: 'Efectivo', oficial: '',
      tipo: 'efectivo', grupo: AUTO, isin: '', indice: '',
      referencia: '', ref: { valor: 61.13, fecha: '2026-12-02', base: '2026-12-02' }, invertido: 61.13,
    },
    {
      id: 'ishares-world', nombre: 'iShares Developed World', oficial: 'iShares Developed World Screened Index Fund (IE) D Acc EUR',
      tipo: 'fondo', grupo: 'Fondos de inversión', isin: 'IE000N51F726', indice: 'MSCI World Screened',
      referencia: 'EUNL.DE', ref: { valor: 151.12, ...FUNDS_REF }, invertido: 149.91,
    },
    {
      id: 'solaria', compras: ['2026-11-11', '2026-11-18'], nombre: 'Solaria Energía', oficial: 'Solaria Energía y Medio Ambiente',
      tipo: 'accion', grupo: 'Acciones y ETF', isin: 'ES0165386014', indice: '',
      referencia: 'SLR.MC', ref: { valor: 144.05, fecha: '2026-12-02', base: '2026-12-02' }, invertido: 166.62,
    },
    {
      id: 'xrp', nombre: 'XRP', oficial: 'XRP (200 XRP en Revolut)',
      tipo: 'cripto', grupo: 'Revolut', isin: '', indice: '',
      referencia: 'XRP-EUR', ref: { valor: 164.02, fecha: '2026-12-03', base: '2026-12-03' }, invertido: 164.15,
    },
    {
      id: 'cuenta-myinvestor', nombre: 'Cuentas MyInvestor', oficial: '',
      tipo: 'efectivo', grupo: 'Dinero en cuenta', isin: '', indice: '',
      referencia: '', ref: { valor: 133.72, fecha: '2026-12-03', base: '2026-12-03' }, invertido: 133.72,
    },
  ],
};
