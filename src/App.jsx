import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import './App.css'

ChartJS.register(ArcElement, Tooltip, Legend);

const questions = [
  "잠들기 어렵다.",
  "수면을 유지하기 어렵다 (자다 깬다).",
  "원하는 시간보다 일찍 깬다.",
  "수면 패턴에 만족하지 못한다.",
  "수면 문제가 낮 동안의 기능(피로, 집중력 등)을 방해한다.",
  "수면 문제가 다른 사람들의 퀄리티에도 영향을 미친다고 생각한다.",
  "현재 수면 문제에 대해 걱정스럽다.",
  "잠자리에 누우면 온갖 생각들이 떠올라 뇌가 깨어있는 느낌이다.",
  "아침에 일어났을 때 개운하지 않고 무거운 느낌이다.",
  "낮 동안 심한 졸음을 느낀다.",
  "잠자리에 들 시간이 다가오면 불안하거나 초조함을 느낀다.",
  "수면 부족으로 인해 감정 기복이 심해지거나 예민해진다."
];

const answers = [
  { text: "전혀 없음", value: 0 },
  { text: "약간", value: 1 },
  { text: "보통", value: 2 },
  { text: "심함", value: 3 },
  { text: "매우 심함", value: 4 }
];

function App() {
  const [theme, setTheme] = useState('light')
  const [step, setStep] = useState(0) // 0: Start, 1-12: Questions, 13: Result
  const [selections, setSelections] = useState(Array(12).fill(null))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const handleStart = () => {
    setSelections(Array(12).fill(null))
    setStep(1)
  }

  const handleAnswer = (value) => {
    const newSelections = [...selections]
    newSelections[step - 1] = value
    setSelections(newSelections)
    setTimeout(() => {
      setStep(prev => prev + 1)
    }, 300) // 부드러운 전환을 위해 약간의 딜레이
  }

  const goPrev = () => {
    if (step > 1) setStep(prev => prev - 1)
  }

  const goNext = () => {
    if (step <= 12 && selections[step - 1] !== null) {
      setStep(prev => prev + 1)
    }
  }

  const resetTest = () => {
    setStep(0)
    setSelections(Array(12).fill(null))
  }

  const getTotalScore = () => {
    return selections.reduce((sum, val) => sum + (val || 0), 0)
  }

  const getResult = () => {
    const score = getTotalScore()
    if (score <= 12) return { title: "정상", desc: "불면증이 아닙니다. 편안한 수면 상태를 잘 유지하고 계시네요!", color: "#4caf50" }
    if (score <= 24) return { title: "가벼운 불면증", desc: "생활 습관 개선이 필요할 수 있습니다. 수면 환경을 점검해보세요.", color: "#ff9800" }
    if (score <= 36) return { title: "중등도 불면증", desc: "전문가와의 상담을 권유드립니다. 낮 동안 피로가 심할 수 있습니다.", color: "#f44336" }
    return { title: "심한 불면증", desc: "전문적인 치료가 강력히 권장됩니다. 의사의 도움을 받아보시기를 권합니다.", color: "#b71c1c" }
  }

  const chartData = {
    labels: ['내 점수', '남은 점수'],
    datasets: [{
      data: [getTotalScore(), 48 - getTotalScore()],
      backgroundColor: [getResult().color, theme === 'light' ? '#e0e0e0' : '#333333'],
      borderWidth: 0,
    }]
  }

  return (
    <div className="app-container">
      <header className="header">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <FiMoon size={24} /> : <FiSun size={24} />}
        </button>
      </header>
      
      <main className="main-content">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="start-screen"
            >
              <h1>오늘 밤, 당신은 평안한가요?</h1>
              <p className="subtitle">불면증 자가진단 (ISI) 테스트</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                onClick={handleStart}
              >
                테스트 시작하기
              </motion.button>
            </motion.div>
          )}

          {step > 0 && step <= 12 && (
            <motion.div 
              key={`q-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="question-screen"
            >
              <div className="progress">
                <span>{step} / 12</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(step / 12) * 100}%` }}></div>
                </div>
              </div>
              <h2 className="question-text">{questions[step - 1]}</h2>
              <div className="answer-list">
                {answers.map((ans, idx) => {
                  const isSelected = selections[step - 1] === ans.value;
                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`btn-answer ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleAnswer(ans.value)}
                    >
                      {ans.text} ({ans.value}점)
                    </motion.button>
                  )
                })}
              </div>
              
              <div className="nav-buttons">
                <button 
                  className="btn-nav" 
                  onClick={goPrev} 
                  disabled={step === 1}
                >
                  ◀ 이전
                </button>
                <button 
                  className="btn-nav" 
                  onClick={goNext} 
                  disabled={selections[step - 1] === null}
                >
                  다음 {step === 12 ? '결과' : '▶'}
                </button>
              </div>
            </motion.div>
          )}

          {step > 12 && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="result-screen"
            >
              <h2>검사 결과: {getTotalScore()}점</h2>
              <div className="chart-container">
                <Doughnut data={chartData} options={{ cutout: '75%', plugins: { tooltip: { enabled: false }, legend: { display: false } } }} />
                <div className="chart-center-text">
                  <span style={{ color: getResult().color }}>{getResult().title}</span>
                </div>
              </div>
              <p className="result-desc">{getResult().desc}</p>
              
              <div className="action-buttons">
                <a href="https://tistory.com" target="_blank" rel="noreferrer" className="btn-secondary">
                  블로그에서 꿀잠 비법 보기
                </a>
                <button className="btn-outline" onClick={resetTest}>
                  테스트 다시 하기
                </button>
              </div>

              <div className="giscus-container">
                <p className="giscus-title">결과에 대한 솔직한 후기를 남겨주세요 👇</p>
                <div className="giscus-placeholder">
                  (GitHub Giscus 댓글 위젯 영역)
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
