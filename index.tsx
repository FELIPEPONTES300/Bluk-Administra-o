

import React, { useState, useMemo, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

// FIX: Corrected Firebase imports to use the v9 compatibility layer ('compat') which provides the v8 namespaced API. This resolves errors where properties like 'apps', 'initializeApp', and 'firestore' were not found on the imported 'firebase' object.
// Firebase v8 compat SDK imports
import firebase from "firebase/compat/app";
import "firebase/compat/analytics";
import "firebase/compat/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAjmyiCSP7SSjR50cyUQKDU6tNxeq9TbiE",
  authDomain: "bluk-administrator.firebaseapp.com",
  projectId: "bluk-administrator",
  storageBucket: "bluk-administrator.firebasestorage.app",
  messagingSenderId: "353101903400",
  appId: "1:353101903400:web:bdb99fe1b88432cd74e71d",
  measurementId: "G-RKFYGNMZYN"
};

// FIX: Updated Firebase initialization to v8 syntax.
// Initialize Firebase with v8 namespaced syntax
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const analytics = firebase.analytics();
const db = firebase.firestore();


// Fix for jsPDF library loaded from CDN
// This declares the jspdf property on the global window object for TypeScript.
declare global {
  interface Window {
    jspdf: any;
    autoTable: any; // Plugin for jsPDF
  }
}

const BLUK_LOGO_BASE64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/wAARCAEOAeMDASIAAhEBAxEB/8QAGwABAQACAwEAAAAAAAAAAAAAAAEGBwIDBAX/xABBEAABAwIFAgMGBQIEBQUAAAABAAIDBBEFEiExQQYHEyJRYXGBkRSRobHBMhQjQlLwFiRicpLh8URTY4Ky0jVD/8QAGQEBAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAIREBAQEAAgICAwEBAQAAAAAAAAABEQIhMRIDQSIyQVH/2gAMAwEAAhEDEQA/APxgiIpCIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIi-hhR1I5gIixQIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIi'

const COLORS = {
  primary: '#D50000', // Red from logo
  background: '#111111',
  surface: '#1E1E1E',
  textPrimary: '#FFFFFF',
  textSecondary: '#A9A9A9',
  border: '#333333',
  white: '#FFFFFF',
  success: '#2ECC71',
  error: '#E74C3C',
};

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const normalizeFilialNome = (rawFilial: string): string => {
  if (!rawFilial) return '';
  const cleaned = rawFilial
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\b(SHOOPING|SHOPPIND|SHOPPINS|SHOPING)\b/g, 'SHOPPING')
    .replace(/\s*-\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleaned.includes('JARDINS')) return 'SHOPPING JARDINS - ARACAJU';
  if ((cleaned.includes('RIO MAR') || cleaned.includes('RIOMAR')) && cleaned.includes('ARACAJU')) {
    return 'SHOPPING RIO MAR - ARACAJU';
  }
  if (cleaned.includes('RIO MAR') || cleaned.includes('RIOMAR')) {
    return 'SHOPPING RIO MAR - RECIFE';
  }
  if (cleaned.includes('RECIFE')) return 'SHOPPING RECIFE';
  if (cleaned.includes('TACARUNA')) return 'SHOPPING TACARUNA';
  if (cleaned.includes('PLAZA')) return 'SHOPPING PLAZA';
  if (cleaned.includes('MANAIRA')) return 'SHOPPING MANAIRA';
  if (cleaned.includes('MIDWAY')) return 'SHOPPING MIDWAY';
  if (cleaned.includes('SALVADOR')) return 'SALVADOR SHOPPING';
  if (cleaned.includes('BARRA')) return 'SHOPPING BARRA';

  return cleaned;
};

const FILIAIS_PADRONIZADAS = [
  'SALVADOR SHOPPING',
  'SHOPPING BARRA',
  'SHOPPING JARDINS - ARACAJU',
  'SHOPPING MANAIRA',
  'SHOPPING MIDWAY',
  'SHOPPING PLAZA',
  'SHOPPING RECIFE',
  'SHOPPING RIO MAR - ARACAJU',
  'SHOPPING RIO MAR - RECIFE',
  'SHOPPING TACARUNA',
] as const;

const normalizeNameKey = (val: string): string =>
  (val || '').replace(/\s+/g, ' ').trim().toLowerCase();

const deduplicateMostRecent = (list: any[]) => {
  const sorted = [...list].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  const seen = new Set<string>();
  return sorted.filter(item => {
    const nameKey = normalizeNameKey(item.resultado?.nome || '');
    const filialKey = normalizeFilialNome(item.resultado?.filial || '');
    const anoKey = (item.resultado?.ano || '').toString().trim();
    if (!nameKey) return true;
    const compositeKey = `${nameKey}__${filialKey}__${anoKey}`;
    if (seen.has(compositeKey)) return false;
    seen.add(compositeKey);
    return true;
  });
};


// --- Helper Functions ---
const formatCurrency = (value) => {
  if (isNaN(value) || value === null) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const parseCurrency = (value) => {
  if (typeof value !== 'string' || !value) return 0;
  const number = parseFloat(value.replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, ''));
  return isNaN(number) ? 0 : number;
};

const isApenasAjudaDeCustoResult = (res: any): boolean => {
  if (!res) return false;
  const comissoesVals = res.comissoes
    ? Object.values(res.comissoes).map((v: any) => Number(v) || 0)
    : [];
  const hasComissao = comissoesVals.some(v => v > 0);
  if (hasComissao) return false;
  return Boolean(res.apenasAjudaDeCusto) || (Number(res.ajudaDeCusto) || 0) > 0;
};

const getComissaoTotalResult = (res: any): number => {
  if (!res) return 0;
  if (isApenasAjudaDeCustoResult(res)) return 0;
  return Number(res.totalGeral) || 0;
};

const getValorCheioExibicaoResult = (res: any): number => {
  if (!res) return 0;
  if (isApenasAjudaDeCustoResult(res)) return Number(res.ajudaDeCusto) || 0;
  return Number(res.totalGeral) || 0;
};

const formatCurrencyOnChange = (value) => {
    if (!value) return '';
    let digits = value.replace(/\D/g, '');
    if (digits === '') return '';
    const numberValue = parseInt(digits, 10) / 100;
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
    }).format(numberValue);
};

const numeroPorExtenso = (valor) => {
    const numAbs = Math.abs(parseFloat(valor) || 0);
    const valorFormatadoNum = numAbs.toFixed(2);
    let [inteiro, centavos] = valorFormatadoNum.split('.').map(v => parseInt(v, 10));

    const unidades = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
    const especiais = ['dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
    const dezenas = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
    const centenas = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

    const getExtenso = (num) => {
        if (num === 0) return '';
        if (num < 10) return unidades[num];
        if (num < 20) return especiais[num - 10];
        if (num < 100) return dezenas[Math.floor(num / 10)] + (num % 10 !== 0 ? ' e ' + unidades[num % 10] : '');
        if (num === 100) return 'cem';
        if (num < 1000) return centenas[Math.floor(num / 100)] + (num % 100 !== 0 ? ' e ' + getExtenso(num % 100) : '');
        return '';
    };

    if (inteiro === 0 && centavos === 0) return 'zero reais';

    let inteiroStr = '';
    if (inteiro > 0) {
        if (inteiro >= 1000000) {
            const milhoes = Math.floor(inteiro / 1000000);
            inteiroStr += getExtenso(milhoes) + (milhoes > 1 ? ' milhões' : ' milhão');
            inteiro %= 1000000;
            if (inteiro > 0) inteiroStr += ' e ';
        }
        if (inteiro >= 1000) {
            const mil = Math.floor(inteiro / 1000);
            inteiroStr += (mil > 1 ? getExtenso(mil) + ' ' : '') + 'mil';
            inteiro %= 1000;
            if (inteiro > 0) inteiroStr += ' e ';
        }
        if (inteiro > 0) {
            inteiroStr += getExtenso(inteiro);
        }
        inteiroStr += ' ' + (parseInt(valorFormatadoNum, 10) > 1 ? 'reais' : 'real');
    }

    let centavosStr = '';
    if (centavos > 0) {
        centavosStr = getExtenso(centavos) + ' ' + (centavos > 1 ? 'centavos' : 'centavo');
    }

    if (inteiroStr && centavosStr) return `${inteiroStr.trim()} e ${centavosStr.trim()}`;
    return (inteiroStr || centavosStr).trim();
};


// --- Components ---
const Header = () => (
  <header className="py-4 px-4 sm:px-8 bg-black flex justify-center sm:justify-start shadow-lg">
    <img src={BLUK_LOGO_BASE64} alt="Bluk Logo" className="h-12" />
  </header>
);

const Notification = ({ message, type, onClose }: { message: string; type: string; onClose: () => void }) => {
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(onClose, 5000); // Auto-dismiss after 5 seconds
        return () => clearTimeout(timer);
    }, [message, onClose]);

    if (!message) return null;

    const baseStyle = 'fixed top-5 right-5 p-4 rounded-lg shadow-lg text-white text-sm z-50 animate-fade-in flex items-center gap-4';
    const typeStyle = type === 'success' ? 'bg-green-600' : 'bg-red-600';

    return (
        <div className={`${baseStyle} ${typeStyle}`}>
            <span>{message}</span>
            <button onClick={onClose} className="font-bold opacity-70 hover:opacity-100">&times;</button>
        </div>
    );
};

interface CalculationStepProps {
    title: string;
    steps: { label: string; value: string }[];
    result: string;
    warning?: string | false;
}

const CalculationStep = ({ title, steps, result, warning }: CalculationStepProps) => (
  <div className="p-4 rounded-lg mb-4" style={{backgroundColor: '#2A2A2A'}}>
      <h4 className="font-bold" style={{color: COLORS.textPrimary}}>{title}</h4>
      {warning ? (
          <p className="text-sm mt-2" style={{color: COLORS.textSecondary}}>{warning}</p>
      ) : (
          <>
              <ul className="text-sm mt-2 space-y-1" style={{color: COLORS.textSecondary}}>
                  {steps.map((step, index) => <li key={index}>{step.label}: <span className="font-semibold" style={{color: COLORS.white}}>{step.value}</span></li>)}
              </ul>
              <p className="mt-3 font-bold text-base" style={{color: COLORS.success}}>➡ Resultado: {result}</p>
          </>
      )}
  </div>
);

const App = () => {
  const [nome, setNome] = useState('');
  const [filial, setFilial] = useState('');
  const [comissoes, setComissoes] = useState(
    MESES.reduce((acc, mes) => ({ ...acc, [mes]: '' }), {})
  );
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('calculator'); // 'calculator', 'history', 'relatorios', or 'recibos'
  const [historico, setHistorico] = useState([]);
  const [todosRegistros, setTodosRegistros] = useState<any[]>([]);
  const [lastDoc, setLastDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [ajudaDeCusto, setAjudaDeCusto] = useState('');
  const [ano, setAno] = useState(new Date().getFullYear().toString());

  // Filters for history
  const [filtroNome, setFiltroNome] = useState('');
  const [filtroFilial, setFiltroFilial] = useState('');
  const [filtroAno, setFiltroAno] = useState('');
  const [historicoVisibleCount, setHistoricoVisibleCount] = useState(10);
  const [deleteConfirmItem, setDeleteConfirmItem] = useState<any>(null);

  // Reports state
  const [filiaisDisponiveis, setFiliaisDisponiveis] = useState<string[]>([...FILIAIS_PADRONIZADAS]);
  const [filtroFilialRelatorio, setFiltroFilialRelatorio] = useState('');
  const [filtroNomeRelatorio, setFiltroNomeRelatorio] = useState('');
  const [filtroAnoRelatorio, setFiltroAnoRelatorio] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [dadosRelatorio, setDadosRelatorio] = useState([]);

  // Receipt modal state
  const [showReciboModal, setShowReciboModal] = useState(false);
  const [reciboNumero, setReciboNumero] = useState('');
  const [reciboPagador, setReciboPagador] = useState('');
  const [reciboEmitente, setReciboEmitente] = useState('');
  const [reciboRefs, setReciboRefs] = useState({ p1: '', p2: '', p3: '', ajuda: '' });

  // Batch receipt tab state ("Gerar Recibo")
  const [loteParcela, setLoteParcela] = useState<'p1' | 'p2' | 'p3' | 'ajuda'>('p1');
  const [loteFilial, setLoteFilial] = useState('todas');
  const [loteAno, setLoteAno] = useState('');
  const [loteBuscaNome, setLoteBuscaNome] = useState('');
  const [loteNumeroInicial, setLoteNumeroInicial] = useState('');
  const [loteMesReferencia, setLoteMesReferencia] = useState('NOVEMBRO');
  const [loteSelectedIds, setLoteSelectedIds] = useState<string[]>([]);
  
  // FIX: Updated Firestore collection reference to v8 syntax.
  const historyCollectionRef = db.collection('calculo13Historico');
  
  const fetchHistory = async (loadMore = false) => {
    if (loading) return;
    setLoading(true);

    try {
        let q = historyCollectionRef.orderBy('createdAt', 'desc').limit(10);

        if (loadMore && lastDoc) {
            q = q.startAfter(lastDoc);
        }

        const querySnapshot = await q.get();
        const newHistoryData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            const date = (data.updatedAt || data.createdAt) ? (data.updatedAt || data.createdAt).toDate() : new Date();
            return {
                id: doc.id,
                createdAtMs: date.getTime(),
                atualizado: Boolean(data.updatedAt),
                data: date.toLocaleDateString('pt-BR'),
                resultado: data.resultado
            };
        });

        setLastDoc(querySnapshot.docs[querySnapshot.docs.length - 1]);
        setHistorico(prev => {
            if (!loadMore) return newHistoryData;
            const existingIds = new Set(prev.map(item => item.id));
            const uniqueNew = newHistoryData.filter(item => !existingIds.has(item.id));
            return [...prev, ...uniqueNew];
        });
        setHasMore(querySnapshot.docs.length === 10);

        if (!loadMore) {
            const allHistorySnapshot = await historyCollectionRef.get();
            const allDocs = allHistorySnapshot.docs.map(doc => {
                const data = doc.data();
                const date = (data.updatedAt || data.createdAt) ? (data.updatedAt || data.createdAt).toDate() : new Date();
                return {
                    id: doc.id,
                    createdAtMs: date.getTime(),
                    atualizado: Boolean(data.updatedAt),
                    data: date.toLocaleDateString('pt-BR'),
                    resultado: data.resultado
                };
            }).sort((a, b) => b.createdAtMs - a.createdAtMs);
            setTodosRegistros(allDocs);
        }

    } catch (e) {
        console.error("Failed to load history from Firestore", e);
        setNotification({ message: 'Erro ao carregar histórico.', type: 'error' });
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    const allFiliais = Array.from(
      new Set<string>([
        ...FILIAIS_PADRONIZADAS,
        ...todosRegistros.map(item => normalizeFilialNome(item.resultado?.filial || '')).filter(Boolean),
      ])
    );
    setFiliaisDisponiveis(allFiliais.sort((a, b) => a.localeCompare(b, 'pt-BR')));
  }, [todosRegistros]);

  const registrosUnicos = useMemo(
    () => deduplicateMostRecent(todosRegistros.length > 0 ? todosRegistros : historico),
    [todosRegistros, historico]
  );

  const handleComissaoChange = (mes, value) => {
    setError('');
    const formattedValue = formatCurrencyOnChange(value);
    setComissoes(prev => ({ ...prev, [mes]: formattedValue }));
  };
  
  const handleCalculate = async () => {
    if (isSaving) return;

    const trimmedName = nome.trim();
    if (!trimmedName) {
      setError('Por favor, informe o nome do funcionário.');
      return;
    }
    if (!filial) {
      setError('Por favor, informe o nome da filial.');
      return;
    }

    const parsedComissoes = MESES.reduce((acc, mes) => ({
      ...acc,
      [mes]: parseCurrency(comissoes[mes]),
    }), {} as Record<string, number>);
    
    const parsedAjudaDeCusto = parseCurrency(ajudaDeCusto);
    const hasAnyValue = Object.values(parsedComissoes).some(val => val > 0);
    const apenasAjudaDeCusto = !hasAnyValue && parsedAjudaDeCusto > 0;

    if (!hasAnyValue && parsedAjudaDeCusto <= 0) {
        setError('Preencha o valor de comissão de pelo menos um mês ou informe a Ajuda de Custo.');
        return;
    }

    setError('');
    setIsSaving(true);

    // --- Calculations ---
    let parcela1 = { calculado: false, valor: 0, soma: 0, media: 0 };
    let parcela2 = { calculado: false, valor: 0, soma: 0, media: 0 };
    let parcela3 = { calculado: false, valor: 0, soma: 0, media: 0 };

    if (!apenasAjudaDeCusto) {
        const mesesP1 = MESES.slice(0, 10);
        const hasAllMonthsP1 = mesesP1.every(mes => comissoes[mes] !== '');
        if (hasAllMonthsP1) {
            const soma = mesesP1.reduce((sum, mes) => sum + parsedComissoes[mes], 0);
            const media = soma / 10;
            const valor = media / 2;
            parcela1 = { calculado: true, soma, media, valor };
        }

        const mesesP2 = MESES.slice(0, 11);
        const hasAllMonthsP2 = mesesP2.every(mes => comissoes[mes] !== '');
        if (hasAllMonthsP2) {
            const soma = mesesP2.reduce((sum, mes) => sum + parsedComissoes[mes], 0);
            const media = soma / 11;
            const valor = media / 2;
            parcela2 = { calculado: true, soma, media, valor };
        }

        const mesesP3 = MESES.slice(0, 12);
        const hasAllMonthsP3 = mesesP3.every(mes => comissoes[mes] !== '');
        if (hasAllMonthsP3) {
            const soma = mesesP3.reduce((sum, mes) => sum + parsedComissoes[mes], 0);
            const media = soma / 12; // Calculo 3
            const valor = media - (parcela1.valor + parcela2.valor);
            parcela3 = { calculado: true, soma, media, valor };
        }
    }

    const total = (parcela1.calculado ? parcela1.valor : 0) + 
                  (parcela2.calculado ? parcela2.valor : 0) + 
                  (parcela3.calculado ? parcela3.valor : 0);

    const filialPadronizada = normalizeFilialNome(filial);

    const newResultado = {
      nome: trimmedName,
      filial: filialPadronizada,
      ano,
      comissoes: parsedComissoes,
      parcela1,
      parcela2,
      parcela3,
      apenasAjudaDeCusto,
      totalGeral: apenasAjudaDeCusto
        ? parsedAjudaDeCusto
        : (parcela3.calculado ? parcela3.soma / 12 : total),
      ajudaDeCusto: parsedAjudaDeCusto
    };

    // --- Save to Firestore (Update or Create) ---
    const historyEntryData = {
        resultado: newResultado,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    };
    
    try {
        if (editingId) {
            // Update existing document without duplicating and put most recent modification first
            const docRef = db.collection('calculo13Historico').doc(editingId);
            await docRef.update({
                resultado: newResultado,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            const nowMs = Date.now();
            const updatedEntry = {
                id: editingId,
                createdAtMs: nowMs,
                atualizado: true,
                data: new Date().toLocaleDateString('pt-BR'),
                resultado: newResultado,
            };
            
            setResultado(newResultado);
            setHistorico(prev => [updatedEntry, ...prev.filter(item => item.id !== editingId)]);
            setTodosRegistros(prev =>
                [updatedEntry, ...prev.filter(item => item.id !== editingId)]
                    .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0))
            );
            setNotification({ message: 'Cálculo atualizado com sucesso!', type: 'success' });
            
        } else {
            // Check for duplicates across all saved records before creating a new one (same name AND same year)
            const baseList = todosRegistros.length > 0 ? todosRegistros : historico;
            const existingEntry = baseList.find(item => 
                normalizeNameKey(item.resultado?.nome || '') === normalizeNameKey(trimmedName) && 
                (item.resultado?.ano || '').toString() === ano.toString()
            );
            if(existingEntry) {
                 setError(`Já existe um cálculo para '${trimmedName}' no ano de ${ano}. Carregue-o do histórico para atualizar.`);
                 setResultado(null); // stay on form
                 return;
            }

            // Create new entry
            const docRef = await historyCollectionRef.add(historyEntryData);
            const nowMs = Date.now();
            const newHistoryEntryForState = {
                id: docRef.id,
                createdAtMs: nowMs,
                atualizado: false,
                data: new Date().toLocaleDateString('pt-BR'),
                resultado: newResultado,
            };
            setEditingId(docRef.id);
            setResultado(newResultado);
            setHistorico(prev => [newHistoryEntryForState, ...prev.filter(item => item.id !== docRef.id)]);
            setTodosRegistros(prev =>
                [newHistoryEntryForState, ...prev.filter(item => item.id !== docRef.id)]
                    .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0))
            );
            setNotification({ message: 'Cálculo salvo com sucesso!', type: 'success' });
        }
    } catch (e) {
        console.error("Error saving document: ", e);
        setError('Falha ao salvar o cálculo no histórico.');
        setNotification({ message: 'Erro ao salvar no banco de dados.', type: 'error' });
    } finally {
        setIsSaving(false);
    }
  };
  
  const handleNewCalculation = () => {
    setNome('');
    setFilial('');
    setAno(new Date().getFullYear().toString());
    setComissoes(MESES.reduce((acc, mes) => ({ ...acc, [mes]: '' }), {}));
    setResultado(null);
    setError('');
    setEditingId(null);
    setAjudaDeCusto('');
  };

  const handleLoadFromHistory = (historyItem) => {
    const { resultado, id } = historyItem;
    setNome(resultado.nome);
    setFilial(normalizeFilialNome(resultado.filial || ''));
    setAno(resultado.ano || new Date().getFullYear().toString());

    const formattedComissoes = MESES.reduce((acc, mes) => {
        const value = resultado.comissoes[mes];
        acc[mes] = value > 0 ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(value) : '';
        return acc;
    }, {});

    setComissoes(formattedComissoes);
    setAjudaDeCusto(resultado.ajudaDeCusto ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(resultado.ajudaDeCusto) : '');
    setEditingId(id);
    setResultado(null); // Go back to form view
    setViewMode('calculator');
  };

  const handleDeleteFromHistory = async (idToDelete: string) => {
    try {
        // FIX: Updated document reference and delete call to v8 syntax.
        const docRef = db.collection('calculo13Historico').doc(idToDelete);
        await docRef.delete();
        setHistorico(prevHistorico => prevHistorico.filter(item => item.id !== idToDelete));
        setTodosRegistros(prev => prev.filter(item => item.id !== idToDelete));
        setLoteSelectedIds(prev => prev.filter(id => id !== idToDelete));
        setDeleteConfirmItem(null);
        setNotification({ message: 'Cálculo excluído com sucesso!', type: 'success' });
    } catch (e) {
        console.error("Error deleting document: ", e);
        setNotification({ message: 'Falha ao excluir o cálculo.', type: 'error' });
    }
  };
  
    const handleOpenReciboModal = () => {
        if (!resultado) return;
        const anoRef = parseInt(resultado.ano, 10) || new Date().getFullYear();
        setReciboNumero('');
        setReciboPagador((resultado.filial || '').trim().toUpperCase());
        setReciboEmitente((resultado.nome || '').trim().toUpperCase());
        setReciboRefs({
            p1: `1ª PARCELA DO 13º DAS COMISSÕES - NOVEMBRO ${anoRef}`,
            p2: `2ª PARCELA DO 13º DAS COMISSÕES - DEZEMBRO ${anoRef}`,
            p3: `3ª PARCELA DO 13º DAS COMISSÕES - JANEIRO ${anoRef + 1}`,
            ajuda: `AJUDA DE CUSTO - DEZEMBRO ${anoRef}`,
        });
        setShowReciboModal(true);
    };

    const drawReciboOnDoc = (
        doc: any,
        boxTop: number,
        params: {
            numero: string;
            pagador: string;
            valor: number;
            referente: string;
            emitente: string;
        }
    ) => {
        const docWidth = doc.internal.pageSize.getWidth();
        const boxLeft = 15;
        const boxW = docWidth - 30; // 180mm on A4
        const innerPadX = 3;
        const innerLeft = boxLeft + innerPadX;
        const innerRight = boxLeft + boxW - innerPadX;
        const innerW = boxW - innerPadX * 2;
        const col2X = innerLeft + 34;

        const valorFormatado = formatCurrency(params.valor).replace(/\u00a0/g, ' ');
        const valorExtenso = numeroPorExtenso(params.valor);
        const pagadorStr = (params.pagador || '').trim().toUpperCase();
        const emitenteStr = (params.emitente || '').trim().toUpperCase();
        const referenteStr = (params.referente || '').trim().toUpperCase();

        // Pre-calculate wrapped lines so the outer border wraps tightly and cleanly
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        const valorW = doc.getTextWidth(valorFormatado);
        const extensoX = col2X + valorW + 4;
        const extensoMaxW = Math.max(40, innerRight - extensoX);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const extensoLines: string[] = doc.splitTextToSize(`(${valorExtenso})`, extensoMaxW);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        const refMaxW = innerRight - col2X;
        const refLines: string[] = doc.splitTextToSize(referenteStr, refMaxW);

        const row1Y = boxTop + 6;
        const row2Y = row1Y + 10;
        const row3Y = row2Y + 9;
        const extraExtensoH = Math.max(0, extensoLines.length - 1) * 4.5;
        const row4Y = row3Y + 5.5 + extraExtensoH;
        const extraRefH = Math.max(0, refLines.length - 1) * 4.5;
        const row5Y = row4Y + 9 + extraRefH;
        const row6Y = row5Y + 8.5;
        const row7Y = row6Y + 14;
        const row8Y = row7Y + 5.8;
        const boxBottom = row8Y + 3.8;
        const boxH = boxBottom - boxTop;

        // White background & outer black frame
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(0, 0, 0);
        doc.setLineWidth(0.5);
        doc.rect(boxLeft, boxTop, boxW, boxH, 'FD');

        // Row 1: RECIBO | [ Nº ... ] | [ R$ ... ]
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.text('RECIBO', innerLeft, row1Y);

        // Gray box for Nº
        doc.setFillColor(204, 204, 204);
        doc.rect(col2X, row1Y - 4.2, 30, 5.6, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text(params.numero ? `Nº ${params.numero}` : 'Nº', col2X + 1, row1Y);

        // Gray box for R$ value
        const valBoxX = innerLeft + 114;
        const valBoxW = 46;
        doc.setFillColor(204, 204, 204);
        doc.rect(valBoxX, row1Y - 4.2, valBoxW, 5.6, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.text(valorFormatado, valBoxX + 1, row1Y);

        // Row 2: Recebi do(s) Sr.(s) <FILIAL underlined>
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        const prefixoRecebi = 'Recebi do(s) Sr.(s) ';
        doc.text(prefixoRecebi, innerLeft, row2Y);
        const prefixoW = doc.getTextWidth(prefixoRecebi);
        const pagadorX = innerLeft + prefixoW;
        doc.text(pagadorStr, pagadorX, row2Y);
        const pagadorW = doc.getTextWidth(pagadorStr);
        doc.setLineWidth(0.35);
        doc.line(pagadorX, row2Y + 0.9, pagadorX + pagadorW, row2Y + 0.9);

        // Row 3: Importância de | R$ valor (extenso)
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text('Importância de', innerLeft, row3Y);
        doc.setFont('helvetica', 'bold');
        doc.text(valorFormatado, col2X, row3Y);
        doc.setFont('helvetica', 'normal');
        doc.text(extensoLines, extensoX, row3Y);

        // Row 4: Referente | Xª PARCELA DO 13º DAS COMISSÕES - MÊS ANO
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text('Referente', innerLeft, row4Y);
        doc.setFont('helvetica', 'bold');
        doc.text(refLines, col2X, row4Y);

        // Row 5: Pelo que para maior clareza firmo o presente.
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text('Pelo que para maior clareza firmo o presente.', innerLeft, row5Y);

        // Row 6: Full-width gray bar for EMITENTE
        doc.setFillColor(204, 204, 204);
        doc.rect(innerLeft, row6Y - 4.2, innerW, 5.6, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.text('EMITENTE', innerLeft + 0.5, row6Y);
        doc.text(emitenteStr, col2X, row6Y);

        // Row 7: LOCAL E DATA
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.text('LOCAL E DATA', innerLeft + 0.5, row7Y);

        // Row 8: Full-width gray bar for ASSINATURA
        doc.setFillColor(204, 204, 204);
        doc.rect(innerLeft, row8Y - 4.2, innerW, 5.6, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.text('ASSINATURA', innerLeft + 0.5, row8Y);

        return boxH;
    };

    const handleDownloadSingleRecibo = (parcelaKey: 'p1' | 'p2' | 'p3' | 'ajuda') => {
        if (!resultado) return;
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert('Erro: A biblioteca de geração de PDF (jsPDF) não foi carregada. Por favor, recarregue a página e tente novamente.');
            return;
        }

        const parcelaMap = {
            p1: { data: resultado.parcela1, label: '1a_Parcela', ref: reciboRefs.p1 },
            p2: { data: resultado.parcela2, label: '2a_Parcela', ref: reciboRefs.p2 },
            p3: { data: resultado.parcela3, label: '3a_Parcela', ref: reciboRefs.p3 },
            ajuda: {
                data: (Number(resultado.ajudaDeCusto) || 0) > 0
                    ? { calculado: true, valor: Number(resultado.ajudaDeCusto) }
                    : { calculado: false, valor: 0 },
                label: 'Ajuda_de_Custo',
                ref: reciboRefs.ajuda,
            },
        };
        const chosen = parcelaMap[parcelaKey];
        if (!chosen.data?.calculado) return;

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

        drawReciboOnDoc(doc, 18, {
            numero: reciboNumero.trim(),
            pagador: reciboPagador,
            valor: chosen.data.valor,
            referente: chosen.ref,
            emitente: reciboEmitente || resultado.nome,
        });

        doc.save(`Recibo_${chosen.label}_${resultado.nome.trim().replace(/\s+/g, '_')}.pdf`);
    };

    const generateAllRecibosSingleSheet = (overrides?: {
        numero: string;
        pagador: string;
        emitente: string;
        refs: { p1: string; p2: string; p3: string; ajuda?: string };
    }) => {
        if (!resultado) return;
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert('Erro: A biblioteca de geração de PDF (jsPDF) não foi carregada. Por favor, recarregue a página e tente novamente.');
            return;
        }

        const anoRef = parseInt(resultado.ano, 10) || new Date().getFullYear();
        const refsToUse = overrides?.refs || {
            p1: `1ª PARCELA DO 13º DAS COMISSÕES - NOVEMBRO ${anoRef}`,
            p2: `2ª PARCELA DO 13º DAS COMISSÕES - DEZEMBRO ${anoRef}`,
            p3: `3ª PARCELA DO 13º DAS COMISSÕES - JANEIRO ${anoRef + 1}`,
            ajuda: `AJUDA DE CUSTO - DEZEMBRO ${anoRef}`,
        };

        const numeroStr = (overrides?.numero ?? '').trim();
        const pagadorStr = overrides?.pagador ?? (resultado.filial || '').trim().toUpperCase();
        const emitenteStr = overrides?.emitente ?? (resultado.nome || '').trim().toUpperCase();

        if (isApenasAjudaDeCustoResult(resultado)) {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
            drawReciboOnDoc(doc, 18, {
                numero: numeroStr,
                pagador: pagadorStr,
                valor: Number(resultado.ajudaDeCusto) || 0,
                referente: refsToUse.ajuda || `AJUDA DE CUSTO - DEZEMBRO ${anoRef}`,
                emitente: emitenteStr,
            });
            doc.save(`Recibo_Ajuda_Custo_${resultado.nome.trim().replace(/\s+/g, '_')}.pdf`);
            return;
        }

        const parcelas = ([
            { key: 'p1', data: resultado.parcela1, ref: refsToUse.p1 },
            { key: 'p2', data: resultado.parcela2, ref: refsToUse.p2 },
            { key: 'p3', data: resultado.parcela3, ref: refsToUse.p3 },
        ] as const).filter(p => p.data?.calculado);

        if (parcelas.length === 0) {
            setNotification({ message: 'Preencha ao menos até Outubro para gerar os recibos das parcelas.', type: 'error' });
            handleOpenReciboModal();
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        const pageHeight = doc.internal.pageSize.getHeight();

        let currentY = 12;

        const numBase = parseInt(numeroStr, 10);
        const hasNumericSeq = !isNaN(numBase) && numeroStr !== '';

        parcelas.forEach((p, idx) => {
            if (idx > 0 && currentY + 75 > pageHeight - 8) {
                doc.addPage();
                currentY = 12;
            }
            const numItemStr = hasNumericSeq
                ? String(numBase + idx).padStart(numeroStr.length, '0')
                : numeroStr;

            const boxH = drawReciboOnDoc(doc, currentY, {
                numero: numItemStr,
                pagador: pagadorStr,
                valor: p.data.valor,
                referente: p.ref,
                emitente: emitenteStr,
            });
            currentY += boxH + 10;
        });

        doc.save(`Recibos_Parcelas_${resultado.nome.trim().replace(/\s+/g, '_')}.pdf`);
    };

    const handleDirectGenerateRecibo = () => {
        generateAllRecibosSingleSheet();
    };

    const handleDownloadAllRecibos = () => {
        generateAllRecibosSingleSheet({
            numero: reciboNumero,
            pagador: reciboPagador,
            emitente: reciboEmitente || resultado.nome,
            refs: reciboRefs,
        });
    };

    const getParcelaByKey = (res: any, key: 'p1' | 'p2' | 'p3' | 'ajuda') => {
        if (!res) return null;
        if (key === 'ajuda') {
            const val = Number(res.ajudaDeCusto) || 0;
            return val > 0 ? { calculado: true, valor: val } : { calculado: false, valor: 0 };
        }
        if (key === 'p1') return res.parcela1;
        if (key === 'p2') return res.parcela2;
        return res.parcela3;
    };

    const handleSelectLoteParcela = (key: 'p1' | 'p2' | 'p3' | 'ajuda') => {
        setLoteParcela(key);
        setLoteSelectedIds([]);
        if (key === 'p1') setLoteMesReferencia('NOVEMBRO');
        else if (key === 'p2' || key === 'ajuda') setLoteMesReferencia('DEZEMBRO');
        else setLoteMesReferencia('JANEIRO');
    };

    const filiaisLote = useMemo(() => {
        return filiaisDisponiveis;
    }, [filiaisDisponiveis]);

    const registrosFiltradosLote = useMemo(() => {
        return registrosUnicos
            .filter(item => {
                const filialItem = normalizeFilialNome(item.resultado?.filial || '');
                const nomeItem = (item.resultado?.nome || '').toLowerCase();
                const anoItem = (item.resultado?.ano || '').toString();

                const filialMatch = loteFilial === 'todas' || filialItem === loteFilial;
                const anoMatch = !loteAno.trim() || anoItem === loteAno.trim();
                const nomeMatch = !loteBuscaNome.trim() || nomeItem.includes(loteBuscaNome.trim().toLowerCase());
                return filialMatch && anoMatch && nomeMatch;
            })
            .sort((a, b) => (a.resultado?.nome || '').localeCompare(b.resultado?.nome || '', 'pt-BR'));
    }, [registrosUnicos, loteFilial, loteAno, loteBuscaNome]);

    const handleToggleLoteId = (id: string) => {
        setLoteSelectedIds(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const handleSelecionarTodosDisponiveisLote = () => {
        const availableIds = registrosFiltradosLote
            .filter(item => getParcelaByKey(item.resultado, loteParcela)?.calculado)
            .map(item => item.id);
        setLoteSelectedIds(availableIds);
    };

    const handleGerarLoteRecibosPDF = () => {
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert('Erro: A biblioteca de geração de PDF (jsPDF) não foi carregada. Por favor, recarregue a página e tente novamente.');
            return;
        }

        const selecionados = registrosFiltradosLote.filter(
            item => loteSelectedIds.includes(item.id) && getParcelaByKey(item.resultado, loteParcela)?.calculado
        );

        if (selecionados.length === 0) {
            setNotification({ message: 'Selecione ao menos um(a) funcionário(a) com a parcela calculada.', type: 'error' });
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        const docWidth = doc.internal.pageSize.getWidth();

        const parcelaOrd = loteParcela === 'p1' ? '1ª' : loteParcela === 'p2' ? '2ª' : '3ª';
        const parcelaSlug =
            loteParcela === 'ajuda'
                ? 'Ajuda_de_Custo'
                : (loteParcela === 'p1' ? '1a_Parcela' : loteParcela === 'p2' ? '2a_Parcela' : '3a_Parcela');
        const mesClean = (loteMesReferencia || '').trim().toUpperCase();
        const hasYearInMes = /\d{4}/.test(mesClean);

        const numInicialStr = loteNumeroInicial.trim();
        const numBase = parseInt(numInicialStr, 10);
        const hasNumericSeq = !isNaN(numBase) && numInicialStr !== '';

        let currentY = 12;

        selecionados.forEach((item, idx) => {
            // Strictly 3 receipts per A4 page
            if (idx > 0 && idx % 3 === 0) {
                doc.addPage();
                currentY = 12;
            } else if (idx > 0) {
                // Subtle dashed cut guide between receipts on the same sheet
                doc.setDrawColor(190, 190, 190);
                doc.setLineWidth(0.25);
                doc.setLineDashPattern([2, 2], 0);
                doc.line(15, currentY - 5, docWidth - 15, currentY - 5);
                doc.setLineDashPattern([], 0);
            }

            const parcelaObj = getParcelaByKey(item.resultado, loteParcela);
            const anoBase = parseInt(item.resultado.ano, 10) || new Date().getFullYear();
            const anoRef = loteParcela === 'p3' && mesClean === 'JANEIRO' ? anoBase + 1 : anoBase;
            const mesFinal = mesClean
                ? (hasYearInMes ? mesClean : `${mesClean} ${anoRef}`)
                : `${anoRef}`;

            const referenteText =
                loteParcela === 'ajuda'
                    ? `AJUDA DE CUSTO - ${mesFinal}`
                    : `${parcelaOrd} PARCELA DO 13º DAS COMISSÕES - ${mesFinal}`;
            const numItemStr = hasNumericSeq
                ? String(numBase + idx).padStart(numInicialStr.length, '0')
                : numInicialStr;

            const boxH = drawReciboOnDoc(doc, currentY, {
                numero: numItemStr,
                pagador: normalizeFilialNome(item.resultado.filial || ''),
                valor: parcelaObj.valor,
                referente: referenteText,
                emitente: (item.resultado.nome || '').trim().toUpperCase(),
            });

            currentY += boxH + 10;
        });

        const filialSlug = loteFilial === 'todas' ? 'Todas_Lojas' : loteFilial.replace(/\s+/g, '_');
        doc.save(`Recibos_${parcelaSlug}_${filialSlug}.pdf`);
    };

  const handleExportPDF = () => {
    if (!resultado) return;
    
    // Safety check for jsPDF library
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert('Erro: A biblioteca de geração de PDF (jsPDF) não foi carregada. Por favor, recarregue a página e tente novamente.');
        console.error("jsPDF library not found on window.jspdf");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    
    const docWidth = doc.internal.pageSize.getWidth();
    const margin = 15;
    let yPos = 20;

    // --- Header ---
    doc.addImage(BLUK_LOGO_BASE64, 'JPEG', margin, yPos, 40, 12.8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(COLORS.background);
    doc.text(`Relatório de 13º Salário - Ano ${resultado.ano || ''}`, docWidth - margin, yPos + 8, { align: 'right' });
    yPos += 25;
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, yPos, docWidth - margin, yPos);
    yPos += 15;

    // --- Employee Info ---
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Funcionário(a):', margin, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(resultado.nome, margin + 35, yPos);
    yPos += 7;

    doc.setFont('helvetica', 'bold');
    doc.text('Filial:', margin, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(resultado.filial, margin + 35, yPos);

    doc.setFont('helvetica', 'bold');
    doc.text('Data de Emissão:', docWidth - margin - 45, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(new Date().toLocaleDateString('pt-BR'), docWidth - margin, yPos, { align: 'right' });
    yPos += 15;

    // --- Commissions Table ---
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Resumo de Comissões', margin, yPos);
    yPos += 2;

    const tableColumn = ["Mês", "Valor da Comissão"];
    const tableRows = MESES.map(mes => [
        mes,
        formatCurrency(resultado.comissoes[mes]),
    ]);

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: yPos,
        theme: 'grid',
        headStyles: { fillColor: [40, 40, 40], textColor: COLORS.white },
        styles: { textColor: [50, 50, 50], cellPadding: 2, fontSize: 9 },
        margin: { left: margin, right: margin }
    });
    
    yPos = doc.autoTable.previous.finalY + 15;
    
    // --- Page Break Check Helper ---
    const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    const checkPageBreak = (spaceNeeded) => {
      if (yPos + spaceNeeded > pageHeight - 20) { // 20 for footer margin
        doc.addPage();
        yPos = 20;
      }
    }
    
    // --- Calculation Details ---
    checkPageBreak(100); // Check if enough space for the details section
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Detalhamento dos Cálculos', margin, yPos);
    yPos += 8;

    const addParcelaToPdf = (title, data, info) => {
        checkPageBreak(40); // space needed for each parcela block
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(30, 30, 30);
        doc.text(title, margin, yPos);
        yPos += 6;
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(80, 80, 80);

        if (!data.calculado) {
            doc.text(`Cálculo não realizado (requer valores até ${info.mes}).`, margin + 5, yPos);
            yPos += 10;
            return;
        }

        doc.text(`Soma (${info.periodo}):`, margin + 5, yPos);
        doc.text(formatCurrency(data.soma), docWidth - margin, yPos, { align: 'right' });
        yPos += 6;
        
        doc.text(`Média (Soma / ${info.divisor}):`, margin + 5, yPos);
        doc.text(formatCurrency(data.media), docWidth - margin, yPos, { align: 'right' });
        yPos += 6;

        if (info.dividePorDois) {
            doc.text('Resultado Parcial (Média / 2):', margin + 5, yPos);
            doc.text(formatCurrency(data.valor), docWidth - margin, yPos, { align: 'right' });
        }

        if (info.isResiduo) {
            const sub = resultado.parcela1.valor + resultado.parcela2.valor;
            doc.text('Subtração (1ª + 2ª parcela):', margin + 5, yPos);
            doc.text(`- ${formatCurrency(sub)}`, docWidth - margin, yPos, { align: 'right' });
        }
        yPos += 6;
        
        doc.setDrawColor(220, 220, 220);
        doc.line(margin + 5, yPos, docWidth - margin, yPos);
        yPos += 6;
        
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(30, 30, 30);
        doc.text('Valor da Parcela:', margin + 5, yPos);
        doc.text(formatCurrency(data.valor), docWidth - margin, yPos, { align: 'right' });

        yPos += 12;
    };
    
    const onlyAjudaPdf = isApenasAjudaDeCustoResult(resultado);
    const ajudaValorPdf = Number(resultado.ajudaDeCusto) || 0;

    if (onlyAjudaPdf) {
        checkPageBreak(35);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(30, 30, 30);
        doc.text('AJUDA DE CUSTO INTEGRAL (MESES ZERADOS)', margin, yPos);
        yPos += 6;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(80, 80, 80);
        doc.text('Todos os meses de comissão estão zerados. Reconhecido apenas o valor cheio da Ajuda de Custo:', margin + 5, yPos);
        yPos += 7;
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(30, 30, 30);
        doc.text('Valor Cheio (Ajuda de Custo):', margin + 5, yPos);
        doc.text(formatCurrency(ajudaValorPdf), docWidth - margin, yPos, { align: 'right' });
        yPos += 14;
    } else {
        addParcelaToPdf('1ª PARCELA', resultado.parcela1, { mes: 'Outubro', periodo: 'Jan-Out', divisor: 10, dividePorDois: true });
        addParcelaToPdf('2ª PARCELA', resultado.parcela2, { mes: 'Novembro', periodo: 'Jan-Nov', divisor: 11, dividePorDois: true });
        addParcelaToPdf('3ª PARCELA (RESÍDUO)', resultado.parcela3, { mes: 'Dezembro', periodo: 'Jan-Dez', divisor: 12, isResiduo: true });
    }

    // --- Final Result ---
    const boxHeight = onlyAjudaPdf ? 30 : (ajudaValorPdf > 0 ? 48 : 40);
    checkPageBreak(boxHeight + 18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Resultado Final', margin, yPos);
    yPos += 8;

    doc.setFillColor(245, 245, 245);
    doc.setDrawColor(220, 220, 220);
    doc.roundedRect(margin, yPos, docWidth - (margin * 2), boxHeight, 3, 3, 'FD');
    
    yPos += 10;
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.setFont('helvetica', 'normal');

    if (onlyAjudaPdf) {
        doc.text('Ajuda de Custo (Valor Cheio):', margin + 10, yPos);
        doc.text(formatCurrency(ajudaValorPdf), docWidth - margin - 10, yPos, { align: 'right' });
        yPos += 7;
        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 10, yPos, docWidth - margin - 10, yPos);
        yPos += 8;
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(COLORS.primary);
        doc.text('TOTAL GERAL:', margin + 10, yPos);
        doc.text(formatCurrency(ajudaValorPdf), docWidth - margin - 10, yPos, { align: 'right' });
    } else {
        doc.text('Primeira Parcela:', margin + 10, yPos);
        doc.text(formatCurrency(resultado.parcela1.valor), docWidth - margin - 10, yPos, { align: 'right' });
        yPos += 8;

        doc.text('Segunda Parcela:', margin + 10, yPos);
        doc.text(formatCurrency(resultado.parcela2.valor), docWidth - margin - 10, yPos, { align: 'right' });
        yPos += 8;

        doc.text('Terceira Parcela:', margin + 10, yPos);
        doc.text(formatCurrency(resultado.parcela3.valor), docWidth - margin - 10, yPos, { align: 'right' });
        yPos += 8;

        if (ajudaValorPdf > 0) {
            doc.text('Ajuda de Custo:', margin + 10, yPos);
            doc.text(formatCurrency(ajudaValorPdf), docWidth - margin - 10, yPos, { align: 'right' });
            yPos += 8;
        }
        
        doc.setDrawColor(200, 200, 200);
        doc.line(margin + 10, yPos, docWidth - margin - 10, yPos);
        yPos += 8;
        
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(COLORS.primary);
        doc.text('TOTAL GERAL:', margin + 10, yPos);
        doc.text(formatCurrency(resultado.totalGeral), docWidth - margin - 10, yPos, { align: 'right' });
    }
    
    // --- Footer ---
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        const footerText = `© ${new Date().getFullYear()} Bluk – Administrativo. Todos os direitos reservados.`;
        doc.text(footerText, docWidth / 2, pageHeight - 10, { align: 'center' });
    }

    doc.save(`Relatorio_13_Comissoes_${resultado.nome.replace(/\s+/g, '_')}.pdf`);
  };

  const handleGerarRelatorio = () => {
    let relatorioFiltrado = registrosUnicos;

    if (filtroFilialRelatorio && filtroFilialRelatorio !== 'todas') {
        relatorioFiltrado = relatorioFiltrado.filter(item => normalizeFilialNome(item.resultado?.filial || '') === filtroFilialRelatorio);
    }

    if (filtroNomeRelatorio) {
        relatorioFiltrado = relatorioFiltrado.filter(item => 
            item.resultado.nome.toLowerCase().includes(filtroNomeRelatorio.toLowerCase())
        );
    }

    if (filtroAnoRelatorio) {
        relatorioFiltrado = relatorioFiltrado.filter(item => item.resultado.ano === filtroAnoRelatorio);
    }

    const inicio = dataInicio ? new Date(dataInicio + 'T00:00:00') : null;
    const fim = dataFim ? new Date(dataFim + 'T23:59:59') : null;

    if (inicio || fim) {
      relatorioFiltrado = relatorioFiltrado.filter(item => {
        const itemDate = new Date(item.data.split('/').reverse().join('-'));
        itemDate.setHours(12,0,0,0); // Avoid timezone issues
        const afterStart = inicio ? itemDate >= inicio : true;
        const beforeEnd = fim ? itemDate <= fim : true;
        return afterStart && beforeEnd;
      });
    }
    
    setDadosRelatorio(relatorioFiltrado);
  };

  const handleExportarRelatorioPDF = () => {
      if (dadosRelatorio.length === 0) {
          setNotification({ message: 'Nenhum dado para exportar. Gere um relatório primeiro.', type: 'error' });
          return;
      }
      if (!window.jspdf || !window.jspdf.jsPDF) {
          alert('Erro: A biblioteca de geração de PDF (jsPDF) não foi carregada.');
          return;
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
      const docWidth = doc.internal.pageSize.getWidth();
      const margin = 15;
      let yPos = 20;

      // Header
      doc.addImage(BLUK_LOGO_BASE64, 'JPEG', margin, yPos, 40, 12.8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('Relatório de Comissões', docWidth - margin, yPos + 8, { align: 'right' });
      yPos += 25;
      doc.setDrawColor(220, 220, 220);
      doc.line(margin, yPos, docWidth - margin, yPos);
      yPos += 10;

      // Filter Info
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Filtros Aplicados:', margin, yPos);
      yPos += 6;
      doc.setFont('helvetica', 'normal');
      doc.text(`Filial: ${filtroFilialRelatorio || 'Todas'}`, margin, yPos);
      doc.text(`Funcionária: ${filtroNomeRelatorio || 'Todas'}`, margin + 50, yPos);
      doc.text(`Ano: ${filtroAnoRelatorio || 'Todos'}`, margin + 110, yPos);
      doc.text(`Período: ${dataInicio ? new Date(dataInicio + 'T00:00:00').toLocaleDateString('pt-BR') : 'N/A'} a ${dataFim ? new Date(dataFim + 'T00:00:00').toLocaleDateString('pt-BR') : 'N/A'}`, docWidth - margin, yPos + 6, { align: 'right' });
      yPos += 16;

      // Table
      const tableColumn = ["Filial", "Funcionária", "Total (Comissão)", "Ajuda de Custo"];
      const tableRows = dadosRelatorio.map(item => [
          normalizeFilialNome(item.resultado?.filial || ''),
          item.resultado.nome,
          formatCurrency(getComissaoTotalResult(item.resultado)),
          formatCurrency(item.resultado.ajudaDeCusto || 0),
      ]);
      const totalGeralRelatorio = dadosRelatorio.reduce((sum, item) => sum + getComissaoTotalResult(item.resultado), 0);
      const totalAjudaDeCusto = dadosRelatorio.reduce((sum, item) => sum + (Number(item.resultado.ajudaDeCusto) || 0), 0);

      doc.autoTable({
          head: [tableColumn],
          body: tableRows,
          startY: yPos,
          theme: 'grid',
          headStyles: { fillColor: [40, 40, 40], textColor: COLORS.white },
          styles: { textColor: [50, 50, 50], cellPadding: 2.5, fontSize: 9 },
          foot: [['', 'TOTAL GERAL', formatCurrency(totalGeralRelatorio), formatCurrency(totalAjudaDeCusto)]],
          footStyles: { fillColor: [230, 230, 230], textColor: [0, 0, 0], fontStyle: 'bold' },
          margin: { left: margin, right: margin }
      });
      
      doc.save(`Relatorio_Comissoes_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const renderFormulario = () => (
    <div className="p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-4xl mx-auto transition-all duration-300 animate-fade-in" style={{backgroundColor: COLORS.surface}}>
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: COLORS.textPrimary }}>Cálculo de 13º por Comissão</h2>
      <p className="text-center mb-8" style={{ color: COLORS.textSecondary }}>Insira os valores de comissão de cada mês.</p>

      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Nome do Funcionário</label>
              <input
                type="text"
                id="nome"
                value={nome}
                onChange={(e) => { setNome(e.target.value); setError(''); }}
                placeholder="Digite o nome completo"
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
            <div>
              <label htmlFor="filial" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Nome da Filial</label>
              <select
                id="filial"
                value={filial}
                onChange={(e) => { setFilial(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              >
                <option value="">Selecione a filial...</option>
                {filiaisDisponiveis.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ano" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Ano de Referência</label>
              <input
                type="number"
                id="ano"
                value={ano}
                onChange={(e) => { setAno(e.target.value); setError(''); }}
                placeholder="Ex: 2024"
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" style={{color: COLORS.textSecondary}}>Valores de Comissão Mensal</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {MESES.map((mes) => (
              <div key={mes}>
                <label htmlFor={mes} className="block text-xs font-medium mb-1" style={{color: COLORS.textSecondary}}>{mes}</label>
                 <div className="relative">
                     <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm" style={{color: COLORS.textSecondary}}>R$</span>
                     <input
                        type="text"
                        id={mes}
                        value={comissoes[mes]}
                        onChange={(e) => handleComissaoChange(mes, e.target.value)}
                        placeholder="0,00"
                        className="w-full pl-9 pr-2 py-2 rounded-lg transition text-sm"
                        style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
                      />
                  </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="ajudaDeCusto" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Ajuda de Custo</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm" style={{color: COLORS.textSecondary}}>R$</span>
            <input
              type="text"
              id="ajudaDeCusto"
              value={ajudaDeCusto}
              onChange={(e) => setAjudaDeCusto(formatCurrencyOnChange(e.target.value))}
              placeholder="0,00"
              className="w-full pl-9 pr-2 py-2 rounded-lg transition text-sm"
              style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
            />
          </div>
        </div>
      </div>

      {error && <p className="text-center mt-6 text-sm" style={{color: COLORS.error}}>{error}</p>}

      <div className="mt-8">
        <button
          onClick={handleCalculate}
          disabled={isSaving}
          style={{ backgroundColor: COLORS.primary }}
          className="w-full text-white font-bold py-4 px-4 rounded-xl hover:opacity-90 transform hover:scale-[1.01] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'SALVANDO...' : (editingId ? 'SALVAR ALTERAÇÕES' : 'CALCULAR E SALVAR')}
        </button>
      </div>
    </div>
  );
  

  const renderResultado = () => {
    const { comissoes, parcela1, parcela2, parcela3, totalGeral, nome, filial, ano: anoResultado, ajudaDeCusto: ajudaValor = 0 } = resultado;
    const onlyAjuda = isApenasAjudaDeCustoResult(resultado);
    const valorCheioAjuda = Number(ajudaValor) || 0;

    return (
     <div className="p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-5xl mx-auto transition-all duration-300 animate-fade-in" style={{backgroundColor: COLORS.surface}}>
        <h2 className="text-2xl sm:text-3xl font-bold text-center" style={{ color: COLORS.textPrimary }}>Resultado do Cálculo</h2>
        <p className="text-center text-lg mb-8" style={{ color: COLORS.textSecondary }}>{nome} – {normalizeFilialNome(filial || '')} ({anoResultado})</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Summary and Final Result */}
            <div>
                <h3 className="text-xl font-bold mb-4" style={{ color: COLORS.textPrimary }}>Resumo dos Valores Fornecidos</h3>
                <div className="max-h-64 overflow-y-auto rounded-lg" style={{border: `1px solid ${COLORS.border}`}}>
                    <table className="w-full text-sm">
                        <thead style={{backgroundColor: '#2A2A2A'}}>
                            <tr>
                                <th className="px-4 py-2 text-left font-medium" style={{color: COLORS.textSecondary}}>Mês</th>
                                <th className="px-4 py-2 text-right font-medium" style={{color: COLORS.textSecondary}}>Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MESES.map(mes => (
                                <tr key={mes} className="border-t" style={{borderColor: COLORS.border}}>
                                    <td className="px-4 py-2" style={{color: COLORS.textPrimary}}>{mes}</td>
                                    <td className="px-4 py-2 text-right" style={{color: COLORS.textSecondary}}>{formatCurrency(comissoes[mes])}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 p-6 rounded-2xl" style={{ backgroundColor: COLORS.primary, color: COLORS.white }}>
                    <h3 className="text-xl font-bold mb-4 text-center">Resultado Final</h3>
                    {onlyAjuda ? (
                      <>
                        <div className="mb-4 text-center">
                          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-black/25">
                            Apenas Ajuda de Custo (Meses Zerados)
                          </span>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between items-baseline">
                            <span className="opacity-85">Ajuda de Custo (Valor Cheio):</span>
                            <span className="font-bold text-lg">{formatCurrency(valorCheioAjuda)}</span>
                          </div>
                        </div>
                        <div className="border-t border-white/30 my-4"></div>
                        <div className="flex justify-between items-baseline text-2xl">
                            <span className="font-bold">Total Geral:</span>
                            <span className="font-bold">{formatCurrency(valorCheioAjuda)}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="space-y-3">
                            <div className="flex justify-between items-baseline"><span className="opacity-80">Primeira Parcela:</span> <span className="font-bold text-lg">{formatCurrency(parcela1.valor)}</span></div>
                            <div className="flex justify-between items-baseline"><span className="opacity-80">Segunda Parcela:</span> <span className="font-bold text-lg">{formatCurrency(parcela2.valor)}</span></div>
                            <div className="flex justify-between items-baseline"><span className="opacity-80">Terceira Parcela:</span> <span className="font-bold text-lg">{formatCurrency(parcela3.valor)}</span></div>
                        </div>
                        <div className="border-t border-white/30 my-4"></div>
                        <div className="flex justify-between items-baseline text-2xl">
                            <span className="font-bold">Total Geral:</span>
                            <span className="font-bold">{formatCurrency(totalGeral)}</span>
                        </div>
                        {valorCheioAjuda > 0 && (
                          <div className="mt-3 pt-3 border-t border-white/20 flex justify-between items-baseline text-base">
                            <span className="opacity-90">Ajuda de Custo:</span>
                            <span className="font-bold">{formatCurrency(valorCheioAjuda)}</span>
                          </div>
                        )}
                      </>
                    )}
                </div>
            </div>
            {/* Right Column: Detailed Calculation */}
            <div>
                 <h3 className="text-xl font-bold mb-4" style={{ color: COLORS.textPrimary }}>Demonstração Detalhada dos Cálculos</h3>
                 {onlyAjuda ? (
                   <div className="p-5 rounded-xl" style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`}}>
                     <h4 className="font-bold text-lg mb-2" style={{ color: COLORS.textPrimary }}>AJUDA DE CUSTO INTEGRAL (MESES ZERADOS)</h4>
                     <p className="text-sm mb-4" style={{ color: COLORS.textSecondary }}>
                       Todos os meses de comissão estão zerados. Para funcionárias que recebem apenas Ajuda de Custo, o sistema reconhece o valor cheio informado.
                     </p>
                     <div className="flex justify-between items-center pt-3 border-t" style={{ borderColor: COLORS.border }}>
                       <span className="font-bold text-sm" style={{ color: COLORS.textSecondary }}>Valor Reconhecido:</span>
                       <span className="font-bold text-xl" style={{ color: COLORS.success }}>{formatCurrency(valorCheioAjuda)}</span>
                     </div>
                   </div>
                 ) : (
                   <>
                     <CalculationStep 
                        title="PRIMEIRA PARCELA (JAN–OUT)"
                        warning={!parcela1.calculado && "Aguardando valores de Janeiro a Outubro para calcular."}
                        steps={[
                            { label: 'Soma dos 10 meses', value: formatCurrency(parcela1.soma) },
                            { label: 'Média dos 10 meses', value: formatCurrency(parcela1.media) },
                            { label: 'Dividido por 2', value: formatCurrency(parcela1.valor) }
                        ]}
                        result={formatCurrency(parcela1.valor)}
                     />
                     <CalculationStep 
                        title="SEGUNDA PARCELA (JAN–NOV)"
                        warning={!parcela2.calculado && "A segunda parcela depende do valor de novembro. Cadastre para completar o cálculo."}
                        steps={[
                            { label: 'Soma dos 11 meses', value: formatCurrency(parcela2.soma) },
                            { label: 'Média dos 11 meses', value: formatCurrency(parcela2.media) },
                            { label: 'Dividido por 2', value: formatCurrency(parcela2.valor) }
                        ]}
                        result={formatCurrency(parcela2.valor)}
                     />
                     <CalculationStep 
                        title="TERCEIRA PARCELA (12 MESES)"
                        warning={!parcela3.calculado && "A terceira parcela depende do valor de dezembro. Cadastre para completar o cálculo final."}
                        steps={[
                            { label: 'Soma dos 12 meses', value: formatCurrency(parcela3.soma) },
                            { label: 'Cálculo 3 (total/12)', value: formatCurrency(parcela3.media) },
                            { label: 'Subtração das parcelas (1ª+2ª)', value: formatCurrency(parcela1.valor + parcela2.valor) },
                        ]}
                        result={formatCurrency(parcela3.valor)}
                     />
                   </>
                 )}
            </div>
        </div>
        
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
             <button
                onClick={handleNewCalculation}
                style={{ backgroundColor: COLORS.primary }}
                className="w-full text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-all duration-200"
            >
                NOVO CÁLCULO
            </button>
             <div className="flex gap-2">
                <button
                    onClick={handleDirectGenerateRecibo}
                    className="flex-1 font-bold py-3 px-4 rounded-xl transition-all duration-200 hover:opacity-90"
                    style={{backgroundColor: '#333333', color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`}}
                >
                    GERAR RECIBO
                </button>
                <button
                    onClick={handleOpenReciboModal}
                    title="Personalizar recibos ou baixar parcela individual"
                    className="px-3.5 py-3 rounded-xl transition-all duration-200 hover:opacity-90 flex items-center justify-center"
                    style={{backgroundColor: '#2A2A2A', color: COLORS.textSecondary, border: `1px solid ${COLORS.border}`}}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                </button>
             </div>
            <button
                onClick={handleExportPDF}
                className="w-full font-bold py-3 px-4 rounded-xl transition-all duration-200"
                style={{backgroundColor: '#333333', color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`}}
            >
                EXPORTAR RELATÓRIO
            </button>
        </div>
    </div>
    )
  };

  const hasActiveHistoryFilter = Boolean(filtroNome.trim() || filtroFilial.trim() || filtroAno.trim());

  const filteredHistoricoAll = useMemo(() => {
    return registrosUnicos.filter(item => {
        const nomeMatch = (item.resultado?.nome || '').toLowerCase().includes(filtroNome.trim().toLowerCase());
        const normFilial = normalizeFilialNome(item.resultado?.filial || '');
        const filialMatch = !filtroFilial || normFilial === filtroFilial;
        const anoMatch = filtroAno.trim() === '' || (item.resultado?.ano || '').toString() === filtroAno.trim();
        return nomeMatch && filialMatch && anoMatch;
    });
  }, [registrosUnicos, filtroNome, filtroFilial, filtroAno]);

  const filteredHistorico = useMemo(() => {
    if (hasActiveHistoryFilter) return filteredHistoricoAll;
    return filteredHistoricoAll.slice(0, historicoVisibleCount);
  }, [filteredHistoricoAll, hasActiveHistoryFilter, historicoVisibleCount]);

  const renderHistorico = () => (
    <div className="p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-5xl mx-auto transition-all duration-300 animate-fade-in" style={{backgroundColor: COLORS.surface}}>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8" style={{ color: COLORS.textPrimary }}>Histórico de Cálculos</h2>
        
        {/* Search Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div>
              <label htmlFor="filtroNome" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Buscar por Nome</label>
              <input
                type="text"
                id="filtroNome"
                value={filtroNome}
                onChange={(e) => setFiltroNome(e.target.value)}
                placeholder="Digite o nome..."
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
            <div>
              <label htmlFor="filtroFilial" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Filtrar por Filial</label>
              <select
                id="filtroFilial"
                value={filtroFilial}
                onChange={(e) => setFiltroFilial(e.target.value)}
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              >
                <option value="">Todas as Filiais</option>
                {filiaisDisponiveis.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filtroAno" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Filtrar por Ano</label>
              <input
                type="number"
                id="filtroAno"
                value={filtroAno}
                onChange={(e) => setFiltroAno(e.target.value)}
                placeholder="Ex: 2024"
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
        </div>

        {/* History List */}
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {filteredHistorico.length > 0 ? filteredHistorico.map(item => {
                const onlyAjudaItem = isApenasAjudaDeCustoResult(item.resultado);
                const valorExibir = getValorCheioExibicaoResult(item.resultado);
                return (
                <div key={item.id} className="p-4 rounded-lg flex flex-wrap justify-between items-center gap-4" style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`}}>
                    <div className="flex-grow">
                        <div className="flex flex-wrap items-center gap-2">
                            <p className="font-bold text-lg" style={{color: COLORS.textPrimary}}>{item.resultado.nome}</p>
                            {onlyAjudaItem && (
                                <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{backgroundColor: 'rgba(46, 204, 113, 0.16)', color: COLORS.success, border: '1px solid rgba(46, 204, 113, 0.35)'}}>
                                    Apenas Ajuda de Custo
                                </span>
                            )}
                        </div>
                        <p className="text-sm" style={{color: COLORS.textSecondary}}>
                            {normalizeFilialNome(item.resultado.filial || '')} – Ano: <span className="text-white font-semibold">{item.resultado.ano}</span> – {item.atualizado ? 'Atualizado em' : 'Lançado em'}: {item.data}
                        </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                        <p className="font-bold text-lg mb-1" style={{color: COLORS.success}}>{formatCurrency(valorExibir)}</p>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => handleLoadFromHistory(item)}
                                className="text-sm px-3 py-1 rounded transition-opacity hover:opacity-80"
                                style={{backgroundColor: COLORS.primary, color: COLORS.white}}
                            >
                                Carregar p/ Atualizar
                            </button>
                            <button 
                                onClick={() => setDeleteConfirmItem(item)}
                                className="p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                                title="Excluir cálculo"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>
                );
            }) : (
                <p className="text-center py-8" style={{color: COLORS.textSecondary}}>Nenhum cálculo encontrado com os filtros atuais.</p>
            )}
        </div>
        {!hasActiveHistoryFilter && (filteredHistoricoAll.length > historicoVisibleCount || (todosRegistros.length === 0 && hasMore)) && (
            <div className="mt-6 text-center">
                <button 
                    onClick={() => {
                        if (todosRegistros.length > 0) {
                            setHistoricoVisibleCount(prev => prev + 10);
                        } else {
                            fetchHistory(true);
                        }
                    }} 
                    disabled={loading}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50"
                >
                    {loading ? 'Carregando...' : 'Carregar Mais'}
                </button>
            </div>
        )}
    </div>
  );

  const renderRelatorios = () => {
    const totalGeralRelatorio = dadosRelatorio.reduce((sum, item) => sum + getComissaoTotalResult(item.resultado), 0);
    const totalAjudaRelatorio = dadosRelatorio.reduce((sum, item) => sum + (Number(item.resultado?.ajudaDeCusto) || 0), 0);

    return (
    <div className="p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-5xl mx-auto transition-all duration-300 animate-fade-in" style={{backgroundColor: COLORS.surface}}>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8" style={{ color: COLORS.textPrimary }}>Relatórios</h2>
        
        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 p-4 rounded-lg" style={{backgroundColor: '#2A2A2A'}}>
            <div>
              <label htmlFor="filtroFilialRelatorio" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Filtrar por Filial</label>
              <select
                id="filtroFilialRelatorio"
                value={filtroFilialRelatorio}
                onChange={(e) => setFiltroFilialRelatorio(e.target.value)}
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              >
                  <option value="todas">Todas as Filiais</option>
                  {filiaisDisponiveis.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="filtroNomeRelatorio" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Funcionária</label>
              <input
                type="text"
                id="filtroNomeRelatorio"
                value={filtroNomeRelatorio}
                onChange={(e) => setFiltroNomeRelatorio(e.target.value)}
                placeholder="Nome da funcionária"
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
            <div>
              <label htmlFor="filtroAnoRelatorio" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Ano Referência</label>
              <input
                type="number"
                id="filtroAnoRelatorio"
                value={filtroAnoRelatorio}
                onChange={(e) => setFiltroAnoRelatorio(e.target.value)}
                placeholder="Ex: 2024"
                className="w-full px-4 py-3 rounded-lg transition"
                style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="dataInicio" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Início</label>
                  <input
                    type="date"
                    id="dataInicio"
                    value={dataInicio}
                    onChange={(e) => setDataInicio(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg transition text-xs"
                    style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
                  />
                </div>
                <div>
                  <label htmlFor="dataFim" className="block text-sm font-medium mb-1" style={{color: COLORS.textSecondary}}>Fim</label>
                  <input
                    type="date"
                    id="dataFim"
                    value={dataFim}
                    onChange={(e) => setDataFim(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg transition text-xs"
                    style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
                  />
                </div>
            </div>
        </div>
        
        <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={handleGerarRelatorio}
              style={{ backgroundColor: COLORS.primary }}
              className="text-white font-bold py-3 px-8 rounded-xl hover:opacity-90 transition-all duration-200"
            >
              GERAR RELATÓRIO
            </button>
            <button
              onClick={handleExportarRelatorioPDF}
              className="font-bold py-3 px-8 rounded-xl transition-all duration-200"
              style={{backgroundColor: '#333333', color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`}}
              disabled={dadosRelatorio.length === 0}
            >
              EXPORTAR PDF
            </button>
        </div>

        {/* Results Table */}
        <div className="max-h-[50vh] overflow-y-auto rounded-lg" style={{border: `1px solid ${COLORS.border}`}}>
            <table className="w-full text-sm text-left">
                <thead className="sticky top-0" style={{backgroundColor: '#2A2A2A'}}>
                    <tr>
                        <th className="px-4 py-3 font-medium" style={{color: COLORS.textSecondary}}>Filial</th>
                        <th className="px-4 py-3 font-medium" style={{color: COLORS.textSecondary}}>Funcionária</th>
                        <th className="px-4 py-3 font-medium" style={{color: COLORS.textSecondary}}>Ano</th>
                        <th className="px-4 py-3 font-medium text-right" style={{color: COLORS.textSecondary}}>Total (Comissão)</th>
                        <th className="px-4 py-3 font-medium text-right" style={{color: COLORS.textSecondary}}>Ajuda de Custo</th>
                    </tr>
                </thead>
                <tbody>
                    {dadosRelatorio.length > 0 ? dadosRelatorio.map(item => {
                        const onlyAjudaRow = isApenasAjudaDeCustoResult(item.resultado);
                        return (
                        <tr key={item.id} className="border-t" style={{borderColor: COLORS.border}}>
                            <td className="px-4 py-3" style={{color: COLORS.textPrimary}}>{normalizeFilialNome(item.resultado?.filial || '')}</td>
                            <td className="px-4 py-3" style={{color: COLORS.textPrimary}}>
                              <span>{item.resultado.nome}</span>
                              {onlyAjudaRow && (
                                <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded" style={{backgroundColor: 'rgba(46, 204, 113, 0.16)', color: COLORS.success}}>
                                  Apenas Ajuda de Custo
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3" style={{color: COLORS.textPrimary}}>{item.resultado.ano}</td>
                            <td className="px-4 py-3 text-right font-semibold" style={{color: COLORS.success}}>{formatCurrency(getComissaoTotalResult(item.resultado))}</td>
                            <td className="px-4 py-3 text-right font-semibold" style={{color: COLORS.textPrimary}}>{formatCurrency(item.resultado.ajudaDeCusto || 0)}</td>
                        </tr>
                        );
                    }) : (
                        <tr>
                            <td colSpan={5} className="text-center py-8" style={{color: COLORS.textSecondary}}>
                                Nenhum dado encontrado. Por favor, ajuste os filtros e gere um novo relatório.
                            </td>
                        </tr>
                    )}
                </tbody>
                {dadosRelatorio.length > 0 && (
                  <tfoot className="sticky bottom-0" style={{backgroundColor: '#2A2A2A'}}>
                      <tr className="border-t-2" style={{borderColor: COLORS.border}}>
                          <td colSpan={3} className="px-4 py-3 font-bold text-right text-base" style={{color: COLORS.textPrimary}}>TOTAL GERAL</td>
                          <td className="px-4 py-3 font-bold text-right text-base" style={{color: COLORS.success}}>{formatCurrency(totalGeralRelatorio)}</td>
                          <td className="px-4 py-3 font-bold text-right text-base" style={{color: COLORS.textPrimary}}>{formatCurrency(totalAjudaRelatorio)}</td>
                      </tr>
                  </tfoot>
                )}
            </table>
        </div>
    </div>
  )};

  const renderGerarRecibos = () => {
    const selecionadosValidos = registrosFiltradosLote.filter(
        item => loteSelectedIds.includes(item.id) && getParcelaByKey(item.resultado, loteParcela)?.calculado
    );
    const totalFolhas = selecionadosValidos.length > 0 ? Math.ceil(selecionadosValidos.length / 3) : 0;

    return (
      <div className="p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-5xl mx-auto transition-all duration-300 animate-fade-in" style={{backgroundColor: COLORS.surface}}>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: COLORS.textPrimary }}>Gerar Recibos por Loja e Parcela</h2>
        <p className="text-center text-sm mb-8" style={{ color: COLORS.textSecondary }}>
          Selecione a parcela e marque os funcionários da filial para gerar até 3 recibos por folha A4.
        </p>

        {/* Step 1: Select Parcela */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2" style={{ color: COLORS.textSecondary }}>
            1. Escolha qual parcela deseja gerar
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {([
              { key: 'p1' as const, titulo: '1ª Parcela', sub: 'Jan–Out (Novembro)' },
              { key: 'p2' as const, titulo: '2ª Parcela', sub: 'Jan–Nov (Dezembro)' },
              { key: 'p3' as const, titulo: '3ª Parcela / Resíduo', sub: 'Jan–Dez (Janeiro)' },
              { key: 'ajuda' as const, titulo: 'Ajuda de Custo', sub: 'Valor Cheio' },
            ]).map(({ key, titulo, sub }) => {
              const active = loteParcela === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectLoteParcela(key)}
                  className="p-4 rounded-xl text-left transition-all flex items-center justify-between"
                  style={{
                    backgroundColor: active ? 'rgba(213, 0, 0, 0.16)' : '#2A2A2A',
                    border: `2px solid ${active ? COLORS.primary : COLORS.border}`,
                  }}
                >
                  <div>
                    <p className="font-bold text-base" style={{ color: COLORS.textPrimary }}>{titulo}</p>
                    <p className="text-xs mt-0.5" style={{ color: COLORS.textSecondary }}>{sub}</p>
                  </div>
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      backgroundColor: active ? COLORS.primary : 'transparent',
                      border: `2px solid ${active ? COLORS.primary : COLORS.textSecondary}`,
                      color: COLORS.white,
                    }}
                  >
                    {active ? '✓' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Store & Receipt Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 rounded-xl" style={{backgroundColor: '#2A2A2A'}}>
          <div className="lg:col-span-2">
            <label htmlFor="loteFilial" className="block text-xs font-medium mb-1" style={{color: COLORS.textSecondary}}>2. Filtrar por Filial / Loja</label>
            <select
              id="loteFilial"
              value={loteFilial}
              onChange={(e) => { setLoteFilial(e.target.value); setLoteSelectedIds([]); }}
              className="w-full px-3 py-2.5 rounded-lg text-sm"
              style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
            >
              <option value="todas">Todas as Filiais</option>
              {filiaisLote.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="loteBuscaNome" className="block text-xs font-medium mb-1" style={{color: COLORS.textSecondary}}>Buscar Funcionário(a)</label>
            <input
              type="text"
              id="loteBuscaNome"
              value={loteBuscaNome}
              onChange={(e) => setLoteBuscaNome(e.target.value)}
              placeholder="Nome..."
              className="w-full px-3 py-2.5 rounded-lg text-sm"
              style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
            />
          </div>
          <div>
            <label htmlFor="loteAno" className="block text-xs font-medium mb-1" style={{color: COLORS.textSecondary}}>Ano</label>
            <input
              type="number"
              id="loteAno"
              value={loteAno}
              onChange={(e) => setLoteAno(e.target.value)}
              placeholder="Todos"
              className="w-full px-3 py-2.5 rounded-lg text-sm"
              style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
            />
          </div>
          <div>
            <label htmlFor="loteMesRef" className="block text-xs font-medium mb-1" style={{color: COLORS.textSecondary}}>Mês no Referente</label>
            <input
              type="text"
              id="loteMesRef"
              value={loteMesReferencia}
              onChange={(e) => setLoteMesReferencia(e.target.value)}
              placeholder="Ex: NOVEMBRO"
              className="w-full px-3 py-2.5 rounded-lg text-sm uppercase"
              style={{backgroundColor: '#333333', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
            />
          </div>
        </div>

        {/* Selection Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSelecionarTodosDisponiveisLote}
              className="text-xs font-bold px-3 py-2 rounded-lg transition hover:opacity-90"
              style={{backgroundColor: '#333333', color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`}}
            >
              Marcar Todos Disponíveis
            </button>
            <button
              type="button"
              onClick={() => setLoteSelectedIds([])}
              className="text-xs font-bold px-3 py-2 rounded-lg transition hover:opacity-90"
              style={{backgroundColor: '#2A2A2A', color: COLORS.textSecondary, border: `1px solid ${COLORS.border}`}}
            >
              Desmarcar Todos
            </button>
            <div className="flex items-center gap-2 ml-2">
              <label htmlFor="loteNumeroInicial" className="text-xs" style={{color: COLORS.textSecondary}}>Nº Inicial (opcional):</label>
              <input
                type="text"
                id="loteNumeroInicial"
                value={loteNumeroInicial}
                onChange={(e) => setLoteNumeroInicial(e.target.value)}
                placeholder="Vazio"
                className="w-20 px-2 py-1.5 rounded-lg text-xs"
                style={{backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary}}
              />
            </div>
          </div>

          <div className="text-sm font-medium" style={{color: COLORS.textSecondary}}>
            <span className="font-bold text-white">{selecionadosValidos.length}</span> selecionado(s) •{' '}
            <span className="font-bold" style={{color: COLORS.success}}>{totalFolhas} folha(s) A4</span>{' '}
            <span className="text-xs">(até 3 recibos/folha)</span>
          </div>
        </div>

        {/* Employee List with Flags */}
        <div className="max-h-[45vh] overflow-y-auto space-y-2.5 pr-1 mb-6">
          {registrosFiltradosLote.length > 0 ? registrosFiltradosLote.map(item => {
            const parcelaObj = getParcelaByKey(item.resultado, loteParcela);
            const disponivel = Boolean(parcelaObj?.calculado);
            const checked = loteSelectedIds.includes(item.id) && disponivel;

            return (
              <label
                key={item.id}
                className={`p-3.5 rounded-xl flex items-center justify-between gap-4 transition-all ${disponivel ? 'cursor-pointer hover:brightness-110' : 'opacity-50 cursor-not-allowed'}`}
                style={{
                  backgroundColor: checked ? 'rgba(213, 0, 0, 0.14)' : '#2A2A2A',
                  border: `1px solid ${checked ? COLORS.primary : COLORS.border}`,
                }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={!disponivel}
                    onChange={() => disponivel && handleToggleLoteId(item.id)}
                    className="w-5 h-5 rounded accent-red-600 cursor-pointer flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm sm:text-base truncate" style={{color: COLORS.textPrimary}}>
                      {item.resultado.nome}
                    </p>
                    <p className="text-xs truncate" style={{color: COLORS.textSecondary}}>
                      {normalizeFilialNome(item.resultado.filial || '')} • Ano {item.resultado.ano || '-'}
                    </p>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  {disponivel ? (
                    <span className="font-bold text-sm sm:text-base" style={{color: COLORS.success}}>
                      {formatCurrency(parcelaObj.valor)}
                    </span>
                  ) : (
                    <span className="text-xs px-2.5 py-1 rounded-md" style={{backgroundColor: '#1E1E1E', color: COLORS.textSecondary}}>
                      {loteParcela === 'ajuda'
                        ? 'Sem Ajuda de Custo'
                        : (isApenasAjudaDeCustoResult(item.resultado) ? 'Apenas Ajuda de Custo' : 'Parcela não calculada')}
                    </span>
                  )}
                </div>
              </label>
            );
          }) : (
            <p className="text-center py-8 text-sm" style={{color: COLORS.textSecondary}}>
              Nenhum funcionário encontrado para os filtros selecionados.
            </p>
          )}
        </div>

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleGerarLoteRecibosPDF}
          disabled={selecionadosValidos.length === 0}
          style={{ backgroundColor: selecionadosValidos.length > 0 ? COLORS.primary : '#444444' }}
          className="w-full text-white font-bold py-4 px-6 rounded-xl hover:opacity-90 transition-all duration-200 disabled:cursor-not-allowed"
        >
          {selecionadosValidos.length > 0
            ? `GERAR RECIBOS EM PDF (${selecionadosValidos.length} RECIBO${selecionadosValidos.length > 1 ? 'S' : ''} EM ${totalFolhas} FOLHA${totalFolhas > 1 ? 'S' : ''})`
            : 'SELECIONE OS FUNCIONÁRIOS PARA GERAR OS RECIBOS'}
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Notification 
        message={notification.message} 
        type={notification.type} 
        onClose={() => setNotification({ message: '', type: '' })} 
      />
      <Header />
      <main className="p-4 sm:p-8 flex flex-col justify-center items-center">
        <h1 
          className="text-4xl sm:text-5xl font-bold text-center mb-8" 
          style={{ color: COLORS.primary, textShadow: '2px 2px 8px rgba(0,0,0,0.5)' }}
        >
          BLUK ADMINISTRATIVO
        </h1>
        <div className="w-full max-w-5xl mb-6 flex flex-wrap justify-center border-b" style={{borderColor: COLORS.border}}>
            <button 
                onClick={() => { setViewMode('calculator'); setResultado(null); handleNewCalculation(); }}
                className={`py-3 px-6 font-bold transition-colors duration-200 ${viewMode === 'calculator' ? `border-b-2 text-white` : 'text-gray-500'}`}
                style={{borderColor: viewMode === 'calculator' ? COLORS.primary : 'transparent'}}
            >
                Calculadora
            </button>
            <button 
                onClick={() => setViewMode('history')}
                className={`py-3 px-6 font-bold transition-colors duration-200 ${viewMode === 'history' ? `border-b-2 text-white` : 'text-gray-500'}`}
                style={{borderColor: viewMode === 'history' ? COLORS.primary : 'transparent'}}
            >
                Histórico
            </button>
             <button 
                onClick={() => setViewMode('relatorios')}
                className={`py-3 px-6 font-bold transition-colors duration-200 ${viewMode === 'relatorios' ? `border-b-2 text-white` : 'text-gray-500'}`}
                style={{borderColor: viewMode === 'relatorios' ? COLORS.primary : 'transparent'}}
            >
                Relatórios
            </button>
            <button 
                onClick={() => setViewMode('recibos')}
                className={`py-3 px-6 font-bold transition-colors duration-200 ${viewMode === 'recibos' ? `border-b-2 text-white` : 'text-gray-500'}`}
                style={{borderColor: viewMode === 'recibos' ? COLORS.primary : 'transparent'}}
            >
                Gerar Recibo
            </button>
        </div>

        {viewMode === 'calculator' && (resultado ? renderResultado() : renderFormulario())}
        {viewMode === 'history' && renderHistorico()}
        {viewMode === 'relatorios' && renderRelatorios()}
        {viewMode === 'recibos' && renderGerarRecibos()}

      </main>
      <footer className="text-center py-6 px-4">
        <p className="text-sm" style={{color: COLORS.textSecondary}}>&copy; {new Date().getFullYear()} Bluk. Todos os direitos reservados.</p>
      </footer>

      {showReciboModal && resultado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto">
          <div
            className="w-full max-w-2xl rounded-2xl shadow-2xl p-6 sm:p-8 animate-fade-in"
            style={{ backgroundColor: COLORS.surface, border: `1px solid ${COLORS.border}` }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold" style={{ color: COLORS.textPrimary }}>
                  Gerar Recibos por Parcela
                </h3>
                <p className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>
                  Funcionário(a): <span className="text-white font-medium">{resultado.nome}</span>
                </p>
              </div>
              <button
                onClick={() => setShowReciboModal(false)}
                className="text-2xl leading-none px-2 py-1 rounded hover:bg-white/10 transition"
                style={{ color: COLORS.textSecondary }}
                aria-label="Fechar"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl" style={{ backgroundColor: '#2A2A2A' }}>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: COLORS.textSecondary }}>
                  Nº do Recibo (opcional)
                </label>
                <input
                  type="text"
                  value={reciboNumero}
                  onChange={(e) => setReciboNumero(e.target.value)}
                  placeholder="Deixe vazio se manual"
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ backgroundColor: '#1E1E1E', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary }}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1" style={{ color: COLORS.textSecondary }}>
                  Recebi do(s) Sr.(s) (Filial / Pagador)
                </label>
                <input
                  type="text"
                  value={reciboPagador}
                  onChange={(e) => setReciboPagador(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm uppercase"
                  style={{ backgroundColor: '#1E1E1E', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary }}
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-medium mb-1" style={{ color: COLORS.textSecondary }}>
                  Emitente (Funcionário(a) que está recebendo)
                </label>
                <input
                  type="text"
                  value={reciboEmitente}
                  onChange={(e) => setReciboEmitente(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm uppercase"
                  style={{ backgroundColor: '#1E1E1E', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {isApenasAjudaDeCustoResult(resultado) ? (
                <div
                  className="p-4 rounded-xl"
                  style={{ backgroundColor: '#2A2A2A', border: `1px solid ${COLORS.border}` }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <p className="font-bold text-base" style={{ color: COLORS.textPrimary }}>
                        Ajuda de Custo (Valor Cheio)
                      </p>
                      <p className="text-sm font-semibold" style={{ color: COLORS.success }}>
                        {formatCurrency(resultado.ajudaDeCusto || 0)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDownloadSingleRecibo('ajuda')}
                      style={{ backgroundColor: COLORS.primary }}
                      className="text-white text-sm font-bold py-2 px-4 rounded-lg hover:opacity-90 transition"
                    >
                      Baixar Recibo
                    </button>
                  </div>
                  <div className="mt-2">
                    <label className="block text-xs mb-1" style={{ color: COLORS.textSecondary }}>
                      Referente a:
                    </label>
                    <input
                      type="text"
                      value={reciboRefs.ajuda}
                      onChange={(e) => setReciboRefs(prev => ({ ...prev, ajuda: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg text-xs uppercase font-medium"
                      style={{ backgroundColor: '#1E1E1E', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary }}
                    />
                  </div>
                </div>
              ) : (
                ([
                  {
                    key: 'p1' as const,
                    titulo: '1ª Parcela (Jan–Out)',
                    parcela: resultado.parcela1,
                    aviso: 'Preencha as comissões de Janeiro a Outubro para liberar.',
                  },
                  {
                    key: 'p2' as const,
                    titulo: '2ª Parcela (Jan–Nov)',
                    parcela: resultado.parcela2,
                    aviso: 'Preencha as comissões de Janeiro a Novembro para liberar.',
                  },
                  {
                    key: 'p3' as const,
                    titulo: '3ª Parcela / Resíduo (Jan–Dez)',
                    parcela: resultado.parcela3,
                    aviso: 'Preencha as comissões de Janeiro a Dezembro para liberar.',
                  },
                ]).map(({ key, titulo, parcela, aviso }) => (
                  <div
                    key={key}
                    className="p-4 rounded-xl"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: `1px solid ${parcela?.calculado ? COLORS.border : '#252525'}`,
                      opacity: parcela?.calculado ? 1 : 0.55,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div>
                        <p className="font-bold text-base" style={{ color: COLORS.textPrimary }}>
                          {titulo}
                        </p>
                        <p className="text-sm font-semibold" style={{ color: parcela?.calculado ? COLORS.success : COLORS.textSecondary }}>
                          {parcela?.calculado ? formatCurrency(parcela.valor) : aviso}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadSingleRecibo(key)}
                        disabled={!parcela?.calculado}
                        style={{ backgroundColor: parcela?.calculado ? COLORS.primary : '#444444' }}
                        className="text-white text-sm font-bold py-2 px-4 rounded-lg hover:opacity-90 transition disabled:cursor-not-allowed"
                      >
                        Baixar Recibo
                      </button>
                    </div>

                    {parcela?.calculado && (
                      <div className="mt-2">
                        <label className="block text-xs mb-1" style={{ color: COLORS.textSecondary }}>
                          Referente a:
                        </label>
                        <input
                          type="text"
                          value={reciboRefs[key]}
                          onChange={(e) => setReciboRefs(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg text-xs uppercase font-medium"
                          style={{ backgroundColor: '#1E1E1E', border: `1px solid ${COLORS.border}`, color: COLORS.textPrimary }}
                        />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 flex flex-wrap justify-between items-center gap-3 pt-4 border-t" style={{ borderColor: COLORS.border }}>
              <button
                onClick={() => setShowReciboModal(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-sm transition hover:opacity-80"
                style={{ backgroundColor: '#333333', color: COLORS.textPrimary }}
              >
                Fechar
              </button>
              {!isApenasAjudaDeCustoResult(resultado) && ([resultado.parcela1, resultado.parcela2, resultado.parcela3].filter(p => p?.calculado).length > 1) && (
                <button
                  onClick={handleDownloadAllRecibos}
                  style={{ backgroundColor: COLORS.success }}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm text-black hover:opacity-90 transition"
                >
                  Baixar Todos em 1 Folha (PDF)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteConfirmItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div
            className="w-full max-w-md rounded-2xl shadow-2xl p-6 animate-fade-in"
            style={{ backgroundColor: COLORS.surface, border: `1px solid ${COLORS.border}` }}
          >
            <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.textPrimary }}>
              Confirmar Exclusão
            </h3>
            <p className="text-sm mb-4" style={{ color: COLORS.textSecondary }}>
              Tem certeza que deseja excluir o cadastro de{' '}
              <span className="text-white font-semibold">{deleteConfirmItem.resultado?.nome}</span>{' '}
              ({normalizeFilialNome(deleteConfirmItem.resultado?.filial || '')} • Ano {deleteConfirmItem.resultado?.ano || '-'})?
            </p>
            <p className="text-xs mb-6 p-3 rounded-lg" style={{ backgroundColor: 'rgba(231, 76, 60, 0.12)', color: '#F5B7B1', border: '1px solid rgba(231, 76, 60, 0.35)' }}>
              Atenção: esta ação apagará o registro permanentemente do banco de dados.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmItem(null)}
                className="px-4 py-2.5 rounded-xl font-bold text-sm transition hover:opacity-85"
                style={{ backgroundColor: '#333333', color: COLORS.textPrimary }}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => handleDeleteFromHistory(deleteConfirmItem.id)}
                className="px-4 py-2.5 rounded-xl font-bold text-sm text-white transition hover:opacity-90"
                style={{ backgroundColor: COLORS.error }}
              >
                Sim, Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);