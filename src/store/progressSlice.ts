import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Tramite {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}

interface ProgressState {
  tramites: Tramite[];
  completedCount: number;
  totalCount: number;
}


const initialTramites: Tramite[] = [
  { id: '1', title: 'Declaración ante notario', completed: false, category: 'formalizacion' },
  { id: '2', title: 'Registro Mercantil en Cámara de Comercio', completed: false, category: 'formalizacion' },
  { id: '3', title: 'Registro Tributario Nacional (RTN)', completed: false, category: 'formalizacion' },
  { id: '4', title: 'Permiso de operación municipal', completed: false, category: 'formalizacion' },
  { id: '5', title: 'Cédula de identidad', completed: false, category: 'documentos' },
  { id: '6', title: 'Comprobante de domicilio', completed: false, category: 'documentos' },
];

const initialState: ProgressState = {
  tramites: initialTramites,
  completedCount: 0,
  totalCount: initialTramites.length,
};

const progressSlice = createSlice({
  name: "progress",
  initialState,
  reducers: {
    toggleTramite: (state, action: PayloadAction<string>) => {
    
      if (!state.tramites) {
        state.tramites = initialTramites;
      }
      
      const tramite = state.tramites.find(t => t.id === action.payload);
      if (tramite) {
        tramite.completed = !tramite.completed;
        state.completedCount = state.tramites.filter(t => t.completed).length;
      }
    },
    setTramiteCompleted: (state, action: PayloadAction<{id: string, completed: boolean}>) => {
      
      if (!state.tramites) {
        state.tramites = initialTramites;
      }
      
      const tramite = state.tramites.find(t => t.id === action.payload.id);
      if (tramite) {
        tramite.completed = action.payload.completed;
        state.completedCount = state.tramites.filter(t => t.completed).length;
      }
    },
    resetProgress: () => initialState,
    initializeProgress: (state) => {
      if (!state.tramites) {
        return initialState;
      }
      return state;
    }
  },
});

export const { toggleTramite, setTramiteCompleted, resetProgress, initializeProgress } = progressSlice.actions;
export default progressSlice.reducer;