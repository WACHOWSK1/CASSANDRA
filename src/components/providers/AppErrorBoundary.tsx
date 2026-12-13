'use client';

import React from 'react';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
  onReturnToMenu?: () => void;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  constructor(props: AppErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Erro inesperado ao renderizar o painel.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[AppErrorBoundary] Erro capturado:', error, info);
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (this.props.onReturnToMenu) {
      this.props.onReturnToMenu();
    }
  };

  handleResetStorage = () => {
    try {
      const keys = [
        'cassandra-rpg-gamestate-v2',
        'estevam-rpg-gamestate-v1',
        'forja_t20_active_session_v1',
      ];
      keys.forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // ignora erro de storage
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen w-screen bg-[#0a0b10] text-white p-6">
          <div className="max-w-lg w-full rounded-2xl border border-[#e63946]/50 bg-[#141724] p-6 shadow-2xl space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#ffd166]">
              Ocorreu um erro ao carregar esta tela
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed">
              O painel detectou um erro inesperado (muitas vezes causado por dados salvos antigos ou
              incompletos no navegador).
            </p>
            <pre className="rounded-xl bg-black/50 border border-white/10 p-3 text-[11px] font-mono text-rose-300 overflow-x-auto whitespace-pre-wrap">
              {this.state.errorMessage}
            </pre>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={this.handleRecover}
                className="px-4 py-2 rounded-xl bg-[#9d4edd] hover:bg-[#c77dff] text-white font-bold text-xs cursor-pointer"
              >
                Voltar ao Menu Inicial
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs cursor-pointer"
              >
                Recarregar Página
              </button>
              <button
                onClick={this.handleResetStorage}
                className="px-4 py-2 rounded-xl bg-rose-900/60 hover:bg-rose-700 text-rose-100 font-semibold text-xs border border-rose-500/40 cursor-pointer"
              >
                Limpar Cache de Sessão
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
