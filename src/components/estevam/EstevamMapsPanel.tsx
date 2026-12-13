'use client';

import React from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { KANNILAR_LOCATIONS } from '@/data/estevamRulesData';
import { KannilarLocationId } from '@/types/estevam';
import {
  Map,
  Building2,
  ShieldAlert,
  Navigation,
  Swords,
  Clock,
  ExternalLink
} from 'lucide-react';

const DISTRICT_COORDS: Record<KannilarLocationId, { x: number; y: number; labelX: number; labelY: number }> = {
  POMAR: { x: 105, y: 265, labelX: 105, labelY: 298 },
  A: { x: 115, y: 192, labelX: 115, labelY: 222 },
  B: { x: 115, y: 74, labelX: 60, labelY: 78 },
  C: { x: 300, y: 74, labelX: 300, labelY: 44 },
  D: { x: 475, y: 46, labelX: 525, labelY: 50 },
  E: { x: 580, y: 145, labelX: 580, labelY: 178 },
  F: { x: 345, y: 192, labelX: 345, labelY: 224 }
};

export const EstevamMapsPanel: React.FC = () => {
  const {
    activeMapTab,
    setActiveMapTab,
    currentLocation,
    moveToLocation,
    jumpToNode,
    alarmLevel,
    wagonState,
    flags,
    defeatedGuards,
    setActiveCombatNPC
  } = useEstevamStore();

  const isCoveredRoute = wagonState.route === 'D-F-E'; // Respeita trava da rota após 14h30 (p. 19)
  const activeRouteLabel = isCoveredRoute ? 'A Roda Dentada (Galeria)' : 'A Fonte (Bebedouro • Pátio)';
  const selectedLocInfo = KANNILAR_LOCATIONS[currentLocation];

  // Cálculo dinâmico de ND na Praça (p. 21 e p. 28)
  const ilseAlive = !defeatedGuards.ilse_marven;
  const escoltaAlive = !defeatedGuards.blindado_escolta;
  const arcano1Alive = !defeatedGuards.arcano_1;
  const arcano2Alive = !defeatedGuards.arcano_2;
  const guardsCount = (ilseAlive ? 1 : 0) + (escoltaAlive ? 1 : 0);
  const arcanosCount = (arcano1Alive ? 1 : 0) + (arcano2Alive ? 1 : 0);
  const pracaND =
    guardsCount === 2 && arcanosCount === 2
      ? 'ND 8 (Praça Completa)'
      : guardsCount === 1 && arcanosCount === 2
      ? 'ND 7 (1 Guarda + 2 Arcanos)'
      : guardsCount === 0 && arcanosCount === 2
      ? 'ND 6 (Somente 2 Arcanos)'
      : guardsCount === 2 && arcanosCount === 0
      ? 'ND 7 (Somente Escolta)'
      : guardsCount + arcanosCount === 0
      ? 'Sem Defensores Ativos'
      : `ND ~${Math.max(4, guardsCount * 2 + arcanosCount * 2)}`;

  return (
    <div className="bg-[#141118]/90 border border-[#e63946]/30 rounded-2xl p-4 flex flex-col gap-3 shadow-xl flex-shrink-0 text-xs">
      {/* Cabeçalho + Seletor dos 3 Mapas do PDF */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-[#ffd166]" />
          <div>
            <h3 className="font-serif font-bold text-sm text-[#ffd166]">
              Esquemas Táticos de Kannilar
            </h3>
            <span className="text-[10px] text-gray-400">
              Mapas oficiais sem escala (pp. 4, 16 e 21) • 15 min por linha a pé
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#0a0b10] border border-white/10 p-1 rounded-xl">
          <button
            onClick={() => setActiveMapTab('distrito')}
            className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
              activeMapTab === 'distrito'
                ? 'bg-[#b91c1c] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Distrito (A–F)
          </button>
          <button
            onClick={() => setActiveMapTab('cadeia')}
            className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
              activeMapTab === 'cadeia'
                ? 'bg-[#b91c1c] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Grades Baixas (p. 16)
          </button>
          <button
            onClick={() => setActiveMapTab('praca')}
            className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
              activeMapTab === 'praca'
                ? 'bg-[#b91c1c] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Praça da Chamada (p. 21)
          </button>
        </div>
      </div>

      {/* ================================================== */}
      {/* MAPA 1: DISTRITO A–F (p. 4)                        */}
      {/* ================================================== */}
      {activeMapTab === 'distrito' && (
        <div className="space-y-3">
          {/* Legenda de Rotas & Tabuleta Ativa */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0a0b10]/85 border border-white/10 rounded-xl px-3 py-2">
            <div className="flex items-center gap-3 flex-wrap text-[11px]">
              <span className={`flex items-center gap-1.5 font-bold ${!isCoveredRoute ? 'text-[#ff758f]' : 'text-gray-500'}`}>
                <span className="w-3 h-1 rounded bg-[#dc2626] inline-block" />
                D–C–E Habitual (A Fonte • Al. 0–2)
              </span>
              <span className={`flex items-center gap-1.5 font-bold ${isCoveredRoute ? 'text-[#48cae4]' : 'text-gray-500'}`}>
                <span className="w-3 h-1 rounded bg-[#14b8a6] inline-block" />
                D–F–E Coberto (A Roda • Al. 3–4)
              </span>
            </div>

            <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
              isCoveredRoute
                ? 'bg-[#14b8a6]/20 text-[#48cae4] border-[#14b8a6]/50'
                : 'bg-[#dc2626]/20 text-[#ff8fa3] border-[#dc2626]/50'
            }`}>
              ROTA ATIVA: {activeRouteLabel}
            </span>
          </div>

          {/* SVG Interativo do Distrito */}
          <div className="bg-[#0d0a0f] border border-[#e0a96d]/25 rounded-2xl p-2 overflow-x-auto">
            <svg viewBox="0 0 660 315" className="w-full h-auto min-w-[460px] select-none">
              {/* Linhas comuns (15 min a pé) */}
              <line x1={105} y1={265} x2={115} y2={192} stroke="#8c7a6b" strokeWidth="2" strokeDasharray="4,4" />
              <line x1={105} y1={265} x2={345} y2={192} stroke="#8c7a6b" strokeWidth="2" strokeDasharray="4,4" />
              <line x1={115} y1={192} x2={115} y2={74} stroke="#bfa382" strokeWidth="2.5" />
              <line x1={115} y1={74} x2={300} y2={74} stroke="#bfa382" strokeWidth="2.5" />
              <line x1={115} y1={74} x2={580} y2={145} stroke="#bfa382" strokeWidth="2" opacity="0.85" />
              <line x1={115} y1={74} x2={345} y2={192} stroke="#bfa382" strokeWidth="2" opacity="0.85" />
              <line x1={300} y1={74} x2={345} y2={192} stroke="#bfa382" strokeWidth="2" opacity="0.85" />

              {/* Rota Habitual VERMELHA: D–C–E */}
              <line
                x1={475} y1={46} x2={300} y2={74}
                stroke="#dc2626"
                strokeWidth={!isCoveredRoute ? '5' : '3'}
                opacity={!isCoveredRoute ? 1 : 0.35}
                className={!isCoveredRoute ? 'active-pulse-line' : ''}
              />
              <line
                x1={300} y1={74} x2={580} y2={145}
                stroke="#dc2626"
                strokeWidth={!isCoveredRoute ? '5' : '3'}
                opacity={!isCoveredRoute ? 1 : 0.35}
                className={!isCoveredRoute ? 'active-pulse-line' : ''}
              />

              {/* Rota Coberta VERDE/TEAL: D–F–E */}
              <line
                x1={475} y1={46} x2={345} y2={192}
                stroke="#14b8a6"
                strokeWidth={isCoveredRoute ? '5' : '3'}
                opacity={isCoveredRoute ? 1 : 0.35}
                className={isCoveredRoute ? 'active-pulse-line' : ''}
              />
              <line
                x1={345} y1={192} x2={580} y2={145}
                stroke="#14b8a6"
                strokeWidth={isCoveredRoute ? '5' : '3'}
                opacity={isCoveredRoute ? 1 : 0.35}
                className={isCoveredRoute ? 'active-pulse-line' : ''}
              />

              {/* Nós clicáveis */}
              {(Object.keys(DISTRICT_COORDS) as KannilarLocationId[]).map((locId) => {
                const pos = DISTRICT_COORDS[locId];
                const info = KANNILAR_LOCATIONS[locId];
                const isHere = currentLocation === locId;
                const isClosedPortao = locId === 'A' && (alarmLevel >= 4 || flags.portaoFechado);

                return (
                  <g
                    key={locId}
                    onClick={() => moveToLocation(locId, 0)}
                    className="cursor-pointer"
                  >
                    {isHere && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={locId === 'POMAR' ? 24 : 26}
                        fill="none"
                        stroke="#ffd166"
                        strokeWidth="2.5"
                        strokeDasharray="5,3"
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={locId === 'POMAR' ? 17 : 20}
                      fill={
                        isClosedPortao
                          ? '#3f1218'
                          : locId === 'POMAR'
                          ? '#1b4332'
                          : isHere
                          ? '#b91c1c'
                          : '#6b121c'
                      }
                      stroke={isHere ? '#ffd166' : isClosedPortao ? '#ff4d6d' : '#e0a96d'}
                      strokeWidth={isHere ? '3' : '2'}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize={locId === 'POMAR' ? '9' : '14'}
                      fontWeight="bold"
                      fontFamily="Cinzel, serif"
                    >
                      {locId === 'POMAR' ? 'POMAR' : info.code}
                    </text>
                    <text
                      x={pos.labelX}
                      y={pos.labelY}
                      textAnchor="middle"
                      fill={isHere ? '#ffd166' : '#f0e6d2'}
                      fontSize="12"
                      fontWeight={isHere ? 'bold' : '600'}
                    >
                      {info.shortName}{isClosedPortao ? ' (FECHADO)' : ''}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Detalhe do Ponto Atual + Deslocamento Rápido (+15 min) */}
          <div className="bg-[#0a0b10]/90 border border-white/10 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Navigation className="w-3.5 h-3.5 text-[#ffd166]" />
                <strong className="text-white text-xs">
                  Posição do Grupo: [{selectedLocInfo.code}] {selectedLocInfo.name}
                </strong>
              </div>
              <p className="text-[11px] text-gray-300 leading-snug">{selectedLocInfo.desc}</p>
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[10px] text-gray-400">Andar para vizinho (+15m):</span>
                {selectedLocInfo.neighbors.map((nId) => {
                  const nInfo = KANNILAR_LOCATIONS[nId];
                  const mins = nId === 'POMAR' || currentLocation === 'POMAR' ? 30 : 15;
                  return (
                    <button
                      key={nId}
                      onClick={() => moveToLocation(nId, mins)}
                      className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-[#e0a96d]/25 border border-white/10 hover:border-[#ffd166]/50 text-[10px] font-mono text-amber-200 flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Clock className="w-2.5 h-2.5" />
                      <span>{nInfo.shortName} (+{mins}m)</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => jumpToNode(selectedLocInfo.defaultSceneId)}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#7f1d1d] hover:from-[#e63946] hover:to-[#9d0208] text-white font-bold text-xs flex items-center gap-1.5 border border-[#ffd166]/40 whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              <span>Abrir Cena</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#ffd166]" />
            </button>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MAPA 2: PLANTA DAS GRADES BAIXAS (p. 16)           */}
      {/* ================================================== */}
      {activeMapTab === 'cadeia' && (
        <div className="space-y-3">
          <div className="bg-[#0d0a0f] border border-[#e0a96d]/25 rounded-2xl p-3 overflow-x-auto">
            <svg viewBox="0 0 680 245" className="w-full h-auto min-w-[480px] select-none">
              {/* Conexões */}
              <line x1={130} y1={50} x2={210} y2={50} stroke="#c89f72" strokeWidth="3" />
              <line x1={130} y1={130} x2={210} y2={130} stroke="#c89f72" strokeWidth="3" />
              <line x1={275} y1={75} x2={275} y2={105} stroke="#c89f72" strokeWidth="3" />
              <line x1={275} y1={155} x2={275} y2={182} stroke="#c89f72" strokeWidth="3" />
              <line x1={340} y1={130} x2={390} y2={130} stroke="#c89f72" strokeWidth="3" />
              <line x1={445} y1={75} x2={445} y2={105} stroke="#c89f72" strokeWidth="3" />
              <line x1={500} y1={130} x2={560} y2={130} stroke="#c89f72" strokeWidth="3" />
              <polyline points="445,155 445,205 560,205" fill="none" stroke="#c89f72" strokeWidth="3" />

              {/* Janela para F */}
              <rect x={15} y={28} width={115} height={44} rx="8" fill="#463f3a" stroke="#e0a96d" strokeWidth="1.5" />
              <text x={72} y={54} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Janela para F</text>

              {/* Enfermaria */}
              <rect x={210} y={28} width={130} height={44} rx="8" fill="#1d4e56" stroke="#48cae4" strokeWidth="2" />
              <text x={275} y={48} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Enfermaria</text>
              <text x={275} y={63} textAnchor="middle" fill="#a8e6ef" fontSize="9.5">Lídia Varn</text>

              {/* C-6 */}
              <rect x={390} y={28} width={110} height={44} rx="8" fill="#463f3a" stroke="#bfa382" strokeWidth="1.5" />
              <text x={445} y={48} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Cela C-6</text>
              <text x={445} y={63} textAnchor="middle" fill="#ffd166" fontSize="9.5">Shaia & Breno</text>

              {/* Nota chaves */}
              <text x={595} y={50} textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">Chaves com o</text>
              <text x={595} y={65} textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">Chefe do Pátio</text>

              {/* Recepção • C */}
              <rect x={15} y={108} width={115} height={44} rx="8" fill="#1d4e56" stroke="#48cae4" strokeWidth="1.5" />
              <text x={72} y={134} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Recepção • C</text>

              {/* Pátio */}
              <rect x={210} y={108} width={130} height={44} rx="8" fill="#1d4e56" stroke="#ffd166" strokeWidth="2" />
              <text x={275} y={128} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Pátio</text>
              <text x={275} y={143} textAnchor="middle" fill="#ff9eaa" fontSize="9.5">
                {defeatedGuards.blindado_patio ? 'Chefe (Fora)' : 'Blindado Chefe'}
              </text>

              {/* Corredor */}
              <rect x={390} y={108} width={110} height={44} rx="8" fill="#463f3a" stroke="#bfa382" strokeWidth="1.5" />
              <text x={445} y={134} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Corredor</text>

              {/* 9 m label */}
              <text x={530} y={122} textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">9 m</text>

              {/* Cela C-7 */}
              <rect x={560} y={108} width={108} height={44} rx="8" fill="#7f1d1d" stroke="#ffd166" strokeWidth="2.5" />
              <text x={614} y={128} textAnchor="middle" fill="#ffd166" fontSize="12" fontWeight="bold">Cela C-7</text>
              <text x={614} y={143} textAnchor="middle" fill="#fff" fontSize="9.5">
                Estevam {defeatedGuards.blindado_c7 ? '' : '• Blindado'}
              </text>

              {/* Porta de serviço • F */}
              <rect x={185} y={182} width={180} height={44} rx="8" fill="#1d4e56" stroke="#48cae4" strokeWidth="1.5" />
              <text x={275} y={208} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Porta de serviço • F</text>

              {/* Anexo */}
              <rect x={560} y={182} width={108} height={44} rx="8" fill="#463f3a" stroke="#bfa382" strokeWidth="1.5" />
              <text x={614} y={202} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Anexo</text>
              <text x={614} y={217} textAnchor="middle" fill="#d1d5db" fontSize="9.5">Detidos após 20h</text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0a0b10]/85 border border-white/10 rounded-xl p-2.5">
            <span className="text-[11px] text-gray-300">
              <Building2 className="w-3.5 h-3.5 inline text-[#48cae4] mr-1" />
              Pilha de roupa = cobertura leve • Parede da enfermaria = total • Furtividade vs Percepção +7 • Grades sem chave: Ladinagem CD 25
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveCombatNPC('blindado_patio')}
                className="px-2.5 py-1 rounded-lg bg-[#9d0208]/40 hover:bg-[#b91c1c] border border-[#ff758f]/40 text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <Swords className="w-3 h-3 text-[#ffd166]" />
                <span>Chefe Pátio</span>
              </button>
              <button
                onClick={() => setActiveCombatNPC('blindado_c7')}
                className="px-2.5 py-1 rounded-lg bg-[#9d0208]/40 hover:bg-[#b91c1c] border border-[#ff758f]/40 text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <Swords className="w-3 h-3 text-[#ffd166]" />
                <span>Blindado C-7</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* MAPA 3: PRAÇA DA CHAMADA (p. 21)                   */}
      {/* ================================================== */}
      {activeMapTab === 'praca' && (
        <div className="space-y-3">
          <div className="bg-[#0d0a0f] border border-[#e0a96d]/25 rounded-2xl p-3 overflow-x-auto">
            <svg viewBox="0 0 680 235" className="w-full h-auto min-w-[480px] select-none">
              {/* Linhas de distância */}
              <line x1={340} y1={62} x2={340} y2={106} stroke="#dc2626" strokeWidth="3" />
              <line x1={170} y1={130} x2={275} y2={130} stroke="#dc2626" strokeWidth="3" />
              <line x1={405} y1={130} x2={510} y2={130} stroke="#dc2626" strokeWidth="3" />
              <line x1={575} y1={154} x2={575} y2={180} stroke="#dc2626" strokeWidth="3" />

              {/* Distâncias */}
              <text x={358} y={88} fill="#ffd166" fontSize="11" fontWeight="bold">6 m</text>
              <text x={222} y={122} textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">9 m</text>
              <text x={458} y={122} textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">9 m</text>

              {/* Tablado • escrivão */}
              <rect x={250} y={16} width={180} height={46} rx="8" fill="#6b121c" stroke="#ffd166" strokeWidth="2" />
              <text x={340} y={37} textAnchor="middle" fill="#ffd166" fontSize="12" fontWeight="bold">Tablado • Escrivão</text>
              <text x={340} y={52} textAnchor="middle" fill="#fca5a5" fontSize="9.5">
                {arcano2Alive ? 'Arcano #2 (Dia 2)' : 'Arcano #2 (Fora)'}
              </text>

              {/* Bancas • entrada */}
              <rect x={22} y={106} width={148} height={48} rx="8" fill="#1d4e56" stroke="#48cae4" strokeWidth="1.5" />
              <text x={96} y={127} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Bancas • Entrada</text>
              <text x={96} y={143} textAnchor="middle" fill="#a8e6ef" fontSize="9.5">Cobertura leve</text>

              {/* Fila */}
              <rect x={275} y={106} width={130} height={48} rx="8" fill="#7f1d1d" stroke="#ffd166" strokeWidth="2.5" />
              <text x={340} y={127} textAnchor="middle" fill="#ffd166" fontSize="12" fontWeight="bold">Fila (Portinhola)</text>
              <text x={340} y={143} textAnchor="middle" fill="#fff" fontSize="9.5">
                {ilseAlive ? 'Ilse' : '—'} • {escoltaAlive ? 'Blindado' : '—'}
              </text>

              {/* Arcadas */}
              <rect x={510} y={106} width={135} height={48} rx="8" fill="#1d4e56" stroke="#48cae4" strokeWidth="1.5" />
              <text x={577} y={127} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Arcadas</text>
              <text x={577} y={143} textAnchor="middle" fill="#fca5a5" fontSize="9.5">
                Colunas (Total) • {arcano1Alive ? 'Arcano #1' : 'Fora'}
              </text>

              {/* Escada para a Galeria */}
              <rect x={470} y={180} width={190} height={40} rx="8" fill="#1b4332" stroke="#2ec4b6" strokeWidth="1.5" />
              <text x={565} y={204} textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="bold">Escada para a Galeria (15m)</text>

              {/* Nota multidão */}
              <text x={22} y={204} fill="#e0a96d" fontSize="11" fontWeight="bold">
                Multidão • terreno difícil até abrir passagem (indicar saída aos civis)
              </text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0a0b10]/85 border border-white/10 rounded-xl p-2.5">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#ff758f]" />
              <span className="font-mono font-bold text-[#ffd166]">{pracaND}</span>
              <span className="text-[10px] text-gray-400">(Na véspera: sem arcanos!)</span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button onClick={() => setActiveCombatNPC('ilse_marven')} className="px-2 py-1 rounded bg-[#9d0208]/40 hover:bg-[#b91c1c] border border-[#ff758f]/40 text-white text-[10px] font-bold cursor-pointer">Ilse</button>
              <button onClick={() => setActiveCombatNPC('blindado_escolta')} className="px-2 py-1 rounded bg-[#9d0208]/40 hover:bg-[#b91c1c] border border-[#ff758f]/40 text-white text-[10px] font-bold cursor-pointer">Blindado</button>
              <button onClick={() => setActiveCombatNPC('arcano_1')} className="px-2 py-1 rounded bg-[#5a189a]/50 hover:bg-[#7b2cbf] border border-[#c77dff]/40 text-white text-[10px] font-bold cursor-pointer">Arcano #1</button>
              <button onClick={() => setActiveCombatNPC('arcano_2')} className="px-2 py-1 rounded bg-[#5a189a]/50 hover:bg-[#7b2cbf] border border-[#c77dff]/40 text-white text-[10px] font-bold cursor-pointer">Arcano #2</button>
              <button onClick={() => setActiveCombatNPC('o_leopardo')} className="px-2 py-1 rounded bg-amber-900/50 hover:bg-amber-700 border border-[#ffd166]/40 text-[#ffd166] text-[10px] font-bold cursor-pointer">O Leopardo (ND 9)</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
