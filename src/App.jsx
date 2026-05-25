import React, { useState } from 'react';
import { agentsData, hotelsData, gourmetData, casesData } from './data/travelData';
import './App.css'; // index.css에 대부분의 스타일이 선언되어 있으나 리셋 및 결합 확인

function App() {
  const [activeCase, setActiveCase] = useState('caseA');
  const [selectedItem, setSelectedItem] = useState(null); // 숙소 or 맛집 상세 모달용
  const [expandedDay, setExpandedDay] = useState(1); // 타임라인 확장 상태 관리

  const currentCase = casesData[activeCase];

  // 상세 모달 열기 함수
  const openModal = (item, type) => {
    setSelectedItem({ ...item, type });
  };

  // 모달 닫기
  const closeModal = () => {
    setSelectedItem(null);
  };

  // SVG 철도 지도 노선 그리기
  const renderSvgMap = () => {
    // 케이스별 도시 노선 좌표
    const coordinates = {
      caseA: [
        { name: "로마", x: 150, y: 220 },
        { name: "볼로냐", x: 140, y: 120 },
        { name: "밀라노", x: 80, y: 70 }
      ],
      caseB: [
        { name: "로마", x: 150, y: 220 },
        { name: "베네치아", x: 190, y: 90 },
        { name: "밀라노", x: 80, y: 70 }
      ],
      caseC: [
        { name: "로마", x: 150, y: 220 },
        { name: "볼로냐", x: 140, y: 120 },
        { name: "베네치아", x: 190, y: 90 },
        { name: "밀라노", x: 80, y: 70 }
      ]
    };

    const dots = coordinates[activeCase];
    
    return (
      <div className="map-wrapper glass-panel" style={{ padding: '24px', margin: '30px auto', maxWidth: '600px', textAlign: 'center' }}>
        <h4 className="text-serif text-gold" style={{ marginBottom: '16px', fontSize: '1.2rem' }}>🚄 실시간 이탈리아 기차 동선 시뮬레이션</h4>
        <svg viewBox="0 0 300 280" width="100%" height="240px" style={{ background: 'rgba(212, 175, 55, 0.03)', borderRadius: '12px' }}>
          {/* 가이드 배경선 */}
          <path d="M 150 220 L 140 120 L 190 90 L 80 70" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="2" strokeDasharray="4" />
          
          {/* 실제 이동 경로 선 애니메이션 */}
          {activeCase === 'caseA' && (
            <path d="M 150 220 L 140 120 L 80 70" fill="none" stroke="var(--secondary-color)" strokeWidth="3" strokeLinecap="round" className="path-anim" />
          )}
          {activeCase === 'caseB' && (
            <path d="M 150 220 L 190 90 L 80 70" fill="none" stroke="var(--secondary-color)" strokeWidth="3" strokeLinecap="round" className="path-anim" />
          )}
          {activeCase === 'caseC' && (
            <path d="M 150 220 L 140 120 L 190 90 L 80 70" fill="none" stroke="var(--secondary-color)" strokeWidth="3" strokeLinecap="round" className="path-anim" />
          )}

          {/* 도시 노드 그리기 */}
          {dots.map((dot, index) => (
            <g key={dot.name} className="node-anim" style={{ animationDelay: `${index * 0.2}s` }}>
              <circle cx={dot.x} cy={dot.y} r="8" fill="var(--bg-color)" stroke={index === 0 ? "var(--accent-color)" : "var(--secondary-color)"} strokeWidth="3" />
              {index === 0 && <circle cx={dot.x} cy={dot.y} r="12" fill="none" stroke="var(--accent-color)" strokeWidth="1" className="ping-anim" />}
              <text x={dot.x + 14} y={dot.y + 5} fill="var(--text-primary)" fontSize="11" fontWeight="bold" fontFamily="var(--font-sans)">
                {dot.name}
              </text>
            </g>
          ))}
        </svg>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
          * 범례: 빨간 원은 입국지(로마), 금빛 원은 경유지 및 종착지입니다.
        </p>
      </div>
    );
  };

  return (
    <div className="app-container">
      {/* 1. 감성적인 히어로 헤더 영역 */}
      <header className="glass-panel" style={{
        marginTop: '30px',
        padding: '60px 24px',
        backgroundImage: 'linear-gradient(to bottom, rgba(11, 34, 64, 0.75), rgba(7, 13, 25, 0.92)), url("/hero.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        border: '1px solid var(--panel-border)',
        overflow: 'hidden'
      }}>
        <span className="title-badge">VIAGGIO IN ITALIA 2027</span>
        <h1 className="main-title text-serif" style={{ color: '#faf6f0', textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
          Bella Italia 2027
        </h1>
        <p className="subtitle" style={{ color: '#d3dfed', maxWidth: '700px', margin: '0 auto 12px' }}>
          조용하고 운치 있는 이탈리아의 겨울을 만끽하는 느린 기차 여정
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--secondary-color)', fontWeight: '600' }}>
          <span> 아빠, 엄마, 06년생 성인 딸 (3인 가족)</span>
          <span>•</span>
          <span> 2027년 1월 13일 ~ 1/24 (11박 12일)</span>
          <span>•</span>
          <span> 초고속 고속열차 여정</span>
        </div>
      </header>

      {/* 2. 에이전트 브리핑 세션 */}
      <section className="briefing-section glass-panel" style={{ marginTop: '40px' }}>
        <div className="briefing-header">
          <span style={{ fontSize: '1.8rem' }}>🤝</span>
          <h3 className="text-serif text-gold">전문 에이전트 팀의 합동 기획 브리핑</h3>
        </div>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '800px' }}>
          여행 계획 수립을 위해 가동된 3인의 전문 에이전트(여행 가이드, 숙박 가이드, 맛집 가이드)가 3인 가족을 위해 한마디씩 제안을 남겼습니다. 카드를 클릭해 확인해 보세요.
        </p>
        <div className="briefing-grid">
          {agentsData.map((agent) => (
            <div key={agent.id} className="agent-card glass-panel" style={{ background: 'rgba(212, 175, 55, 0.02)' }}>
              <div className="agent-profile">
                <div className="agent-avatar">{agent.emoji}</div>
                <div className="agent-info">
                  <h4>{agent.name}</h4>
                  <p>{agent.role}</p>
                </div>
              </div>
              <p className="agent-speech">{agent.briefing}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 탭 비교 및 일정 메인 시스템 */}
      <h2 className="card-section-title text-serif" style={{ marginTop: '50px' }}>맞춤형 여정 계획 (Case 선택)</h2>
      <div className="tab-container">
        <button 
          className={`tab-btn ${activeCase === 'caseA' ? 'active' : ''}`}
          onClick={() => { setActiveCase('caseA'); setExpandedDay(1); }}
        >
          🍴 Case A: 미식 & 학술 힐링 (로마-볼로냐-밀라노)
        </button>
        <button 
          className={`tab-btn ${activeCase === 'caseB' ? 'active' : ''}`}
          onClick={() => { setActiveCase('caseB'); setExpandedDay(1); }}
        >
          🛶 Case B: 낭만 & 물의 도시 (로마-베네치아-밀라노)
        </button>
        <button 
          className={`tab-btn ${activeCase === 'caseC' ? 'active' : ''}`}
          onClick={() => { setActiveCase('caseC'); setExpandedDay(1); }}
        >
          ✨ Case C: 4대 핵심 통합형 (로마-볼로냐-베네치아-밀라노)
        </button>
      </div>

      {/* 4. 컨셉 및 경로 설명 */}
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '30px', borderLeft: '4px solid var(--secondary-color)' }}>
        <h3 className="text-serif text-gold" style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{currentCase.title}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '10px' }}>
          총 기간: {currentCase.duration} | 중간 거점: {currentCase.cities.join(' → ')}
        </p>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
          {currentCase.concept}
        </p>
      </div>

      {/* 5. SVG 지도 시뮬레이션 */}
      {renderSvgMap()}

      {/* 6. 일자별 상세 타임라인 */}
      <h3 className="text-serif text-gold" style={{ fontSize: '1.8rem', textAlign: 'center', marginTop: '40px', marginBottom: '10px' }}>
        📅 일자별 슬로우 트래블 타임라인
      </h3>
      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '30px' }}>
        날짜를 클릭하시면 세부 여정을 확인하실 수 있습니다. 하루 2~3개 내외의 극도로 여유로운 힐링 동선입니다.
      </p>

      <div className="timeline">
        {currentCase.days.map((day) => {
          const isExpanded = expandedDay === day.day;
          return (
            <div key={day.day} className={`timeline-item ${isExpanded ? 'active' : ''}`}>
              <div 
                className="timeline-dot" 
                onClick={() => setExpandedDay(isExpanded ? null : day.day)}
                style={{ cursor: 'pointer', transform: isExpanded ? 'scale(1.15)' : 'none', transition: 'all 0.3s' }}
              >
                D{day.day}
              </div>
              
              <div 
                className="timeline-content glass-panel"
                style={{ 
                  cursor: 'pointer',
                  borderLeft: isExpanded ? '4px solid var(--secondary-color)' : '1px solid var(--panel-border)',
                  background: isExpanded ? 'var(--panel-bg)' : 'rgba(255,255,255,0.01)'
                }}
                onClick={() => setExpandedDay(isExpanded ? null : day.day)}
              >
                <div className="timeline-header">
                  <span className="day-title text-serif">
                    Day {day.day} • {day.date}
                  </span>
                  <span className="city-badge">📍 {day.city}</span>
                </div>
                
                {day.hotel && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--secondary-color)', marginBottom: '12px', fontWeight: '500' }}>
                    🏨 숙소 구역: {day.hotel} (치안 극상지)
                  </p>
                )}

                {isExpanded ? (
                  <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.4s ease-out' }}>
                    {day.timeline.map((item, idx) => (
                      <div key={idx} className="event-box">
                        <span className="event-time">{item.time}</span>
                        <h5 className="event-title">{item.title}</h5>
                        <p className="event-desc">{item.desc}</p>
                      </div>
                    ))}
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px dashed var(--panel-border)', paddingTop: '10px', marginTop: '10px' }}>
                      💡 <strong>가이드 팁:</strong> 1월 겨울철에는 해가 일찍 집니다. 오후 4시 반 전후로 모든 야외 걷기 동선을 따뜻하고 아기자기한 카페 실내 티타임으로 유도하여 감기 걱정 없이 여유를 즐깁니다.
                    </div>
                  </div>
                ) : (
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {day.timeline[0]?.title} 등 총 {day.timeline.length}개의 여유로운 힐링 동선 보기...
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 7. 치안/가성비 숙소 추천 리스트 */}
      <h2 className="card-section-title text-serif">🏨 가성비 & 안전 최우선 가족 숙소 컬렉션</h2>
      <p style={{ textAlign: 'center', fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '-16px auto 40px' }}>
        기차역 접근 대로변 및 대사관 밀집 구역 등 철저한 치안 안전 분석을 거치고, 3인 패밀리/트리플 침구류를 보유한 평점 8.5 이상의 극강의 가성비 4성급 부티크 호텔입니다.
      </p>

      <div className="cards-grid">
        {Object.entries(hotelsData).flatMap(([city, list]) => 
          list.map((hotel, idx) => (
            <div key={`${city}-${idx}`} className="info-card glass-panel">
              <div className="card-image-placeholder">
                🏢
                <span className="card-badge" style={{ background: 'var(--primary-color)' }}>
                  {city === 'rome' ? '🏛️ 로마' : city === 'bologna' ? '🍝 볼로냐' : city === 'venice' ? '🛶 베네치아' : '🛍️ 밀라노'}
                </span>
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span>📍 {hotel.zone}</span>
                  <span className="card-rating">⭐ 평점 {hotel.rating}</span>
                </div>
                <h4 className="card-title text-serif">{hotel.name}</h4>
                <p className="card-desc">
                  {hotel.desc.substring(0, 100)}...
                </p>
                <div className="card-footer">
                  <span className="card-price">{hotel.price}</span>
                  <span className="card-link" onClick={() => openModal(hotel, 'hotel')}>
                    안전 분석 & 상세 보기 →
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 8. 맛집 및 인생 카페 추천 리스트 */}
      <h2 className="card-section-title text-serif">🍝 아기자기한 카페 & 담백한 로컬 맛집</h2>
      <p style={{ textAlign: 'center', fontSize: '0.92rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '-16px auto 40px' }}>
        06년생 딸아이의 인스타그램 핫플 카페 1순위 취향과, 짠맛을 중화하고 담백한 정통 다이닝을 선호하는 부모님의 건강 밸런스를 모두 조율한 명품 식탁 목록입니다.
      </p>

      <div className="cards-grid">
        {Object.entries(gourmetData).flatMap(([city, data]) => {
          const items = [...data.cafes.map(c => ({...c, cat: '카페'})), ...data.restaurants.map(r => ({...r, cat: '로컬 맛집'}))];
          return items.map((item, idx) => (
            <div key={`${city}-gourmet-${idx}`} className="info-card glass-panel">
              <div className="card-image-placeholder" style={{ background: item.cat === '카페' ? 'rgba(212,175,55,0.1)' : 'rgba(192,92,60,0.1)' }}>
                {item.cat === '카페' ? '☕' : '🍝'}
                <span className="card-badge" style={{ background: item.cat === '카페' ? 'var(--secondary-color)' : 'var(--accent-color)' }}>
                  {city === 'rome' ? '로마' : city === 'bologna' ? '볼로냐' : city === 'venice' ? '베네치아' : '밀라노'} • {item.cat}
                </span>
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span>✨ {item.type}</span>
                </div>
                <h4 className="card-title text-serif">{item.name}</h4>
                <p className="card-desc">
                  {item.desc.substring(0, 100)}...
                </p>
                <div className="card-footer">
                  <span className="card-price">{item.budget}</span>
                  <span className="card-link" onClick={() => openModal(item, 'gourmet')}>
                    시그니처 & 추천 이유 →
                  </span>
                </div>
              </div>
            </div>
          ));
        })}
      </div>

      {/* 9. 에이전트 상세 모달 팝업 */}
      {selectedItem && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()} style={{ animation: 'zoomIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-header">
              <span className="modal-tag">
                {selectedItem.type === 'hotel' ? '🏨 추천 숙소 정보' : '🍴 감성 미식 정보'}
              </span>
              <h3 className="modal-title text-serif" style={{ marginTop: '10px' }}>{selectedItem.name}</h3>
              {selectedItem.zone && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>📍 위치: {selectedItem.zone}</p>}
              {selectedItem.type && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>✨ 분류: {selectedItem.type} / {selectedItem.cat}</p>}
            </div>

            {selectedItem.type === 'hotel' ? (
              <>
                <div className="modal-section">
                  <h4>💡 호텔 추천 핵심 상세</h4>
                  <p>{selectedItem.desc}</p>
                </div>
                <div className="modal-section" style={{ background: 'rgba(46, 125, 50, 0.05)', padding: '16px', borderRadius: '12px', borderLeft: '4px solid var(--success-color)' }}>
                  <h4>🛡️ 전문 숙박 에이전트 치안/안전 분석</h4>
                  <p style={{ color: 'var(--text-primary)' }}>{selectedItem.safety}</p>
                </div>
                <div className="modal-section">
                  <h4>💰 1월 비수기 대략적 요금</h4>
                  <p style={{ fontWeight: '700', color: 'var(--accent-color)' }}>{selectedItem.price}</p>
                </div>
              </>
            ) : (
              <>
                <div className="modal-section">
                  <h4>🎯 카페/맛집 핵심 소개</h4>
                  <p>{selectedItem.desc}</p>
                </div>
                <div className="modal-section" style={{ background: 'rgba(212, 175, 55, 0.05)', padding: '16px', borderRadius: '12px', borderLeft: '4px solid var(--secondary-color)' }}>
                  <h4>⭐️ 시그니처 추천 메뉴 및 예산</h4>
                  <p><strong>대표 메뉴:</strong> {selectedItem.specialty || '로컬 시그니처 퀴진'}</p>
                  <p><strong>평균 대략적 예산:</strong> {selectedItem.budget}</p>
                </div>
                <div className="modal-section">
                  <h4>💡 이탈리아 패밀리 안심 팁</h4>
                  <p>주문 시 <strong>"Per favore, poco sale (소금은 적게 넣어주세요)"</strong>라고 요청하시면, 부모님의 입맛과 신진대사에 가장 유익한 자극 없는 슴슴하고 담백한 이탈리아 슬로우푸드 다이닝을 맛볼 수 있습니다.</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 10. 세련된 푸터 영역 */}
      <footer className="glass-panel">
        <div className="footer-logo text-serif">BELLA ITALIA 2027</div>
        <p style={{ marginBottom: '10px' }}>아빠, 엄마, 딸 3인 가족의 품격 있고 고요한 겨울 이탈리아 열차 기행</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          © 2027 Bella Italia Co. Built with Gemini AI Agent team. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
