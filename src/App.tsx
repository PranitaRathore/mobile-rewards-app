import { useState, useRef, useEffect } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion'
import imgCoin from './imports/1Wallet-1/0aff1fda364e66d2908666a3b4b681a738fa6a9b.png'
import imgWallet from './imports/1Wallet-1/63c69cb3f52d293bde72865e5f673e6b93fd4964.png'
import imgUpi from './imports/1Wallet-1/579f5ef08cb5c44c90644ba51f1cba4299e227bc.png'
import imgApproved from './imports/2CashOutSuccess-1/7c338703771ce455fb149f3a53b40970c3fe937b.png'
import imgRocket from './imports/2CashOutSuccess-1/1d7a1ec571c7badddafb66f065a9be4fc97305fa.png'
import imgCalendar from './imports/5NextDayReturn-1/7b71dfa00be1d32932e1d5e61e5db4525919d837.png'
import imgSymbolBg from './imports/5NextDayReturn-1/f0dc2deb316092262db01837df51331449ba9c17.png'

/* ------------------------------------------------------------------ *
 * Rewards app prototype
 * Flow: wallet -> cash-out success -> task -> task complete -> (leave)
 *       -> next-day return -> continue earning -> ... -> ₹50 milestone
 *
 * Product rules:
 *  - 10 coins = ₹1, 50 coins = ₹5
 *  - each task awards exactly +60 coins (= ₹6)
 *  - cash-out progress only counts coins earned AFTER the last cash-out
 *  - milestone at ₹50; progress never resets on a missed day
 * ------------------------------------------------------------------ */

const GOAL = 50 // ₹ needed for next cash-out
const TASK_REWARD = 6 // ₹ per completed task (60 coins)

const GRADIENT = 'linear-gradient(20deg, #2939c0 0%, #5868fa 105%)'

type Screen = 'wallet' | 'success' | 'task' | 'completed' | 'nextday'

type Task = {
  id: string
  title: string
  time: string
  value: string
  icon: 'survey' | 'game'
}

const RECOMMENDED: Task[] = [
  { id: 't1', title: 'Quick Survey', time: '~ 18 min', value: '32.92', icon: 'survey' },
  { id: 't2', title: 'Play and Earn', time: '~ 12 min', value: '52.14', icon: 'game' },
  { id: 't3', title: 'Play and Earn', time: '~ 4 min', value: '20.00', icon: 'game' },
]

/* ------------------------------- icons ------------------------------- */

function RupeeCoin({ size = 22 }: { size?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img src={imgCoin} alt="" className="absolute inset-0 size-full object-contain pointer-events-none" />
      <span
        className="absolute inset-0 flex items-center justify-center text-white font-semibold"
        style={{ fontSize: size * 0.5, lineHeight: 1 }}
      >
        ₹
      </span>
    </div>
  )
}

function SurveyIcon() {
  return (
    <svg width="19" height="22" viewBox="0 0 19 22" fill="none">
      <path
        d="M6 2.5H4a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4.5a2 2 0 0 0-2-2h-2M6 2.5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 13 2.5v1A1.5 1.5 0 0 1 11.5 5h-4A1.5 1.5 0 0 1 6 3.5v-1ZM6 12l2 2 4-4.5"
        stroke="#F5FAFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function GameIcon() {
  return (
    <svg width="19" height="22" viewBox="0 0 20 20" fill="none">
      <path
        d="M6.5 9h-3M5 7.5v3M13 8.5h.01M15.5 10.5h.01M6 15a3.5 3.5 0 0 1-3.4-4.3l1-4.4A3.5 3.5 0 0 1 7 3.5h6a3.5 3.5 0 0 1 3.4 2.8l1 4.4A3.5 3.5 0 0 1 11 13H9a3.5 3.5 0 0 0-3 2Z"
        stroke="#F5FAFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Chevron({ dir = 'left' }: { dir?: 'left' | 'right' }) {
  return (
    <svg width="9" height="16" viewBox="0 0 9 16" fill="none" style={{ transform: dir === 'right' ? 'rotate(180deg)' : undefined }}>
      <path d="M7.5 1 1 8l6.5 7" stroke="#33373D" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ------------------------------ chrome ------------------------------ */

function StatusBar() {
  return (
    <div className="h-11 w-full flex items-center justify-between px-6 pt-2 text-black shrink-0 select-none">
      <span className="text-[15px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="black"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="4.5" width="3" height="7.5" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity="0.4"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="black"><path d="M8 3.2c2 0 3.9.8 5.3 2.1l1.4-1.5A9.5 9.5 0 0 0 8 1 9.5 9.5 0 0 0 1.3 3.8l1.4 1.5A7.5 7.5 0 0 1 8 3.2Z"/><path d="M8 6.6c1.1 0 2.1.4 2.9 1.2l1.4-1.5A6 6 0 0 0 8 4.6a6 6 0 0 0-4.3 1.7l1.4 1.5A4 4 0 0 1 8 6.6Z"/><path d="M8 10.8 10 8.6a3 3 0 0 0-4 0L8 10.8Z"/></svg>
        <div className="flex items-center"><div className="w-[23px] h-3 rounded-[3px] border border-black/40 flex items-center px-[1px]"><div className="w-[17px] h-2 rounded-[1px] bg-black" /></div><div className="w-[1.5px] h-1.5 rounded-r bg-black/40 ml-[1px]" /></div>
      </div>
    </div>
  )
}

function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#e2e6ef]">
      <div className="flex flex-col items-center gap-4 px-4 pt-3 pb-2">{children}</div>
      <div className="h-[38px] flex items-end justify-center pb-2">
        <div className="w-[134px] h-[5px] rounded-full bg-[#464a53]" />
      </div>
    </div>
  )
}

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full h-[46px] rounded-full text-white text-[16px] font-semibold font-outfit"
      style={{ backgroundImage: GRADIENT }}
    >
      {children}
    </motion.button>
  )
}

/* --------------------------- progress card --------------------------- */

function ProgressCard({ progress, animateFill }: { progress: number; animateFill?: boolean }) {
  const pct = Math.min(100, (progress / GOAL) * 100)
  const remaining = Math.max(0, GOAL - progress)
  const reached = progress >= GOAL
  return (
    <div className="w-full bg-white rounded-xl border border-[#e0e0e0] px-4 py-4 flex flex-col gap-3">
      <div className="flex items-center justify-between text-[14px]">
        <span className="font-outfit font-semibold text-[#33373d]">YOUR NEXT CASH OUT</span>
        <span className="font-semibold">
          <motion.span
            key={progress}
            initial={{ scale: 1.4, color: '#00a74c' }}
            animate={{ scale: 1, color: '#211d4e' }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="inline-block"
          >
            ₹{progress}
          </motion.span>
          <span className="text-[#858585]"> / ₹{GOAL}</span>
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-[#eeedf5] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: reached ? 'linear-gradient(90deg,#00a74c,#39d98a)' : '#00a74c' }}
          initial={animateFill ? { width: `${Math.max(0, ((progress - TASK_REWARD) / GOAL) * 100)}%` } : false}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      {reached ? (
        <div className="flex items-center gap-1.5">
          <span className="text-[13px] font-semibold text-[#00a74c]">🎉 Cash-out available!</span>
        </div>
      ) : (
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-[#3848d2]">₹{remaining} more to reach your goal</span>
          <span className="text-[#858585] text-[12px] font-outfit">~ {Math.ceil(remaining / TASK_REWARD)} task</span>
        </div>
      )}
    </div>
  )
}

function TaskRow({ task, selected, onClick }: { task: Task; selected: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      animate={selected ? { borderColor: '#3848d2', backgroundColor: '#f6f7ff' } : { borderColor: '#e0e0e0', backgroundColor: '#ffffff' }}
      className="w-full flex items-center justify-between rounded-lg border px-2 py-3 text-left"
    >
      <div className="flex items-center gap-2.5">
        <div className="size-9 rounded-full bg-[#3848d2] flex items-center justify-center shrink-0">
          {task.icon === 'survey' ? <SurveyIcon /> : <GameIcon />}
        </div>
        <div className="flex flex-col">
          <span className="font-outfit font-semibold text-[15px] text-[#33373d] leading-5">{task.title}</span>
          <span className="font-outfit text-[13px] text-[#75757d] leading-5">{task.time}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <RupeeCoin size={20} />
        <span className="font-bold text-[14px] text-[#33373d]">{task.value}</span>
      </div>
    </motion.button>
  )
}

/* ----------------------- coin badge (top right) ---------------------- */

function CoinBadge({ coins, pulse }: { coins: number; pulse: boolean }) {
  return (
    <motion.div
      id="coin-badge"
      animate={pulse ? { scale: [1, 1.25, 1] } : { scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-1 rounded-full px-3 py-1"
      style={{ backgroundImage: 'linear-gradient(90deg,#efc555,#feffcb 71%,#fdf8e4)' }}
    >
      <RupeeCoin size={18} />
      <span className="font-bold text-[14px] text-[#895803] tabular-nums">{coins}</span>
    </motion.div>
  )
}

/* =============================== screens ============================== */

/* --- 1. Wallet with swipe-to-withdraw --- */
function WalletScreen({ onWithdraw }: { onWithdraw: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const maxRef = useRef(300)
  const draggingRef = useRef(false)
  const startRef = useRef(0)
  const [done, setDone] = useState(false)
  const labelOpacity = useTransform(x, (v) => 1 - Math.min(1, v / (maxRef.current * 0.6)))

  const getMax = () => (trackRef.current ? trackRef.current.offsetWidth - 56 : 300)

  const onDown = (e: React.PointerEvent) => {
    if (done) return
    draggingRef.current = true
    maxRef.current = getMax()
    startRef.current = e.clientX - x.get()
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return
    const next = Math.max(0, Math.min(maxRef.current, e.clientX - startRef.current))
    x.set(next)
  }
  const onUp = () => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (x.get() > maxRef.current * 0.6) {
      setDone(true)
      animate(x, maxRef.current, { type: 'spring', stiffness: 300, damping: 30 })
      setTimeout(onWithdraw, 260)
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 30 })
    }
  }

  useEffect(() => {
    maxRef.current = getMax()
  }, [])

  const history = [
    { t: 'Survey Reward', d: '15 Aug, 2026', v: '+ 20.00', icon: 'survey' as const },
    { t: 'Play and Earn', d: '15 Aug, 2026', v: '+ 32.92', icon: 'game' as const },
    { t: 'Survey Reward', d: '15 Aug, 2026', v: '+ 20.00', icon: 'survey' as const },
  ]

  return (
    <div className="flex flex-col h-full">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 py-3">
        <Chevron />
        <span className="font-outfit font-semibold text-[18px] text-[#33373d]">Wallet</span>
      </div>

      <div className="flex-1 overflow-y-auto scroll-area px-4 pb-[110px]">
        {/* balance card */}
        <div className="relative rounded-xl overflow-hidden h-[141px] p-5" style={{ backgroundImage: GRADIENT }}>
          <p className="text-white/90 text-[14px] font-medium">Total Balance</p>
          <p className="text-white text-[34px] font-bold leading-tight mt-1">₹90</p>
          <div className="flex items-center gap-1.5 mt-2">
            <RupeeCoin size={21} />
            <span className="text-white text-[16px] font-semibold">900 coins</span>
          </div>
          <img src={imgWallet} alt="" className="absolute right-0 top-1 h-[139px] w-[178px] object-cover pointer-events-none" />
        </div>
        <p className="text-[#75757d] text-[12px] mt-1.5">Minimum cash out ₹50</p>

        {/* transactions */}
        <div className="flex items-center justify-between mt-6">
          <span className="font-outfit font-semibold text-[16px] text-[#33373d]">Transaction History</span>
          <span className="text-[#283abf] text-[14px] font-outfit">View all</span>
        </div>
        <div className="mt-3 bg-white rounded-xl border border-[#e0e0e0] p-3 flex flex-col gap-5">
          {history.map((h, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-full bg-[#3848d2] flex items-center justify-center">
                  {h.icon === 'survey' ? <SurveyIcon /> : <GameIcon />}
                </div>
                <div className="flex flex-col">
                  <span className="font-outfit font-medium text-[15px] text-[#33373d]">{h.t}</span>
                  <span className="font-outfit text-[13px] text-[#75757d]">{h.d}</span>
                </div>
              </div>
              <span className="font-bold text-[16px] text-[#0ba14e]">{h.v}</span>
            </div>
          ))}
        </div>

        {/* payout */}
        <p className="font-outfit font-semibold text-[16px] text-[#33373d] mt-6">Payout method</p>
        <div className="mt-3 bg-white rounded-xl border border-[#e0e0e0] p-3 flex items-center gap-2.5">
          <div className="w-[39px] h-[26px] rounded-lg overflow-hidden shadow-[0px_1px_6px_0px_rgba(0,0,0,0.05)] shrink-0">
            <img src={imgUpi} alt="UPI" className="size-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-outfit font-medium text-[15px] text-[#33373d]">abc123@okicici</span>
            <span className="font-outfit text-[12px] text-[#75757d]">UPI ID</span>
          </div>
        </div>
        <p className="text-[#283abf] text-[14px] font-outfit mt-3">+ Add another method</p>
      </div>

      {/* swipe to withdraw */}
      <BottomBar>
        <div
          ref={trackRef}
          className="relative w-full h-14 rounded-full overflow-hidden select-none"
          style={{ backgroundImage: GRADIENT, boxShadow: 'inset 3px 6px 10px rgba(1,1,20,.15)' }}
        >
          <motion.span
            style={{ opacity: labelOpacity }}
            className="absolute inset-0 flex items-center justify-center text-white font-outfit font-semibold text-[16px] pointer-events-none"
          >
            Withdraw&nbsp;&nbsp;₹90
          </motion.span>
          <motion.div
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="absolute top-1 left-1 size-12 rounded-full bg-white flex items-center justify-center cursor-grab active:cursor-grabbing touch-none z-10"
            style={{ x, boxShadow: '0 8px 15px rgba(1,1,20,.35)' }}
          >
            <Chevron dir="right" />
            <span className="sr-only">Swipe to withdraw</span>
          </motion.div>
        </div>
        <span className="text-[12px] text-[#858585]">Swipe to withdraw</span>
      </BottomBar>
    </div>
  )
}

/* --- 2. Cash-out success --- */
function SuccessScreen({ amount, onNext, onLater }: { amount: number; onNext: () => void; onLater: () => void }) {
  return (
    <div className="flex flex-col h-full" style={{ background: 'linear-gradient(#ebfff4, #ffffff 22%)' }}>
      <StatusBar />
      <div className="px-5 py-3"><Chevron /></div>
      <div className="flex-1 overflow-y-auto scroll-area px-4 pb-[130px]">
        <div className="flex flex-col items-center gap-2.5 mt-2">
          <motion.img
            src={imgApproved}
            alt=""
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            className="h-[94px] w-[114px] object-contain"
          />
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[#0ba14e] text-[28px] font-bold">₹{amount}</motion.p>
          <p className="text-[#000024] text-[18px] font-semibold">successfully cashed out</p>
          <p className="text-[#858585] text-[14px]">To abc123@okicici · Ref MHB4239102</p>
        </div>

        <div className="mt-7">
          <ProgressCard progress={0} />
        </div>

        {/* quick task teaser — tap to start the next task */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={onNext} className="w-full mt-4 bg-[#eaf8f0] rounded-xl p-3 flex flex-col gap-2 text-left">
          <div className="flex items-center justify-between w-full">
            <span className="font-semibold text-[14px] text-[#33373d]">Here's a quick one 🔥</span>
            <Chevron dir="right" />
          </div>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-full bg-[#00a74c] flex items-center justify-center"><SurveyIcon /></div>
              <div className="flex flex-col">
                <span className="font-outfit font-semibold text-[15px] text-[#33373d] leading-5">Quick Survey</span>
                <span className="font-outfit text-[13px] text-[#75757d] leading-5">~ 4 min</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5"><RupeeCoin size={20} /><span className="font-bold text-[14px] text-[#33373d]">6.00</span></div>
          </div>
        </motion.button>

        <div className="mt-4 bg-[#f6f7ff] rounded-xl p-3 flex items-center gap-3">
          <img src={imgRocket} alt="" className="h-[61px] w-[64px] object-contain shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="font-outfit font-medium text-[16px] text-[#3848d2] leading-5">Come back tomorrow and keep earning!</span>
            <span className="text-[13px] text-[#33373d]">Your progress will be waiting for you</span>
          </div>
        </div>
      </div>

      <BottomBar>
        <PrimaryButton onClick={onNext}>Start Next Task</PrimaryButton>
        <button onClick={onLater} className="text-[#3949d3] text-[16px] font-semibold font-outfit">Maybe Later</button>
      </BottomBar>
    </div>
  )
}

/* --- 3. Task in progress --- */
function TaskScreen({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-5 py-3"><button onClick={onBack}><Chevron /></button></div>
      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-10">
        <p className="text-[#33373d] text-[26px] font-semibold text-center leading-8">User working on the task</p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="h-[160px] w-px bg-[#33373d] relative"
        >
          <div className="absolute -bottom-1 -left-[5px] w-0 h-0 border-l-[6px] border-r-[6px] border-t-[10px] border-l-transparent border-r-transparent border-t-[#33373d]" />
        </motion.div>
        <p className="text-[#33373d] text-[26px] font-semibold text-center leading-8">Task Completed</p>
        <PrimaryButton onClick={onComplete}>Mark task as completed</PrimaryButton>
      </div>
    </div>
  )
}

/* --- 4. Task completed (coins fly to wallet) --- */
function CompletedScreen({
  progress,
  onKeepEarning,
  onDone,
  selectedTask,
  setSelectedTask,
}: {
  progress: number
  onKeepEarning: () => void
  onDone: () => void
  selectedTask: string | null
  setSelectedTask: (id: string) => void
}) {
  const [badgeCoins, setBadgeCoins] = useState((progress - TASK_REWARD) * 10)
  const [pulse, setPulse] = useState(false)
  const [flyingCoins, setFlyingCoins] = useState<number[]>([])
  const reached = progress >= GOAL

  useEffect(() => {
    // launch a few coins toward the badge, then bump the badge count
    const ids = [0, 1, 2, 3, 4]
    setFlyingCoins(ids)
    const t = setTimeout(() => {
      setBadgeCoins(progress * 10)
      setPulse(true)
      setTimeout(() => setPulse(false), 500)
      setFlyingCoins([])
    }, 850)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex flex-col h-full bg-white relative">
      <StatusBar />
      <div className="flex items-center justify-between px-5 py-3">
        <Chevron />
        <CoinBadge coins={badgeCoins} pulse={pulse} />
      </div>

      {/* flying coins from center hero to badge (top-right) */}
      <AnimatePresence>
        {flyingCoins.map((i) => (
          <motion.div
            key={i}
            className="absolute z-50 pointer-events-none"
            initial={{ left: '50%', top: 150, x: '-50%', scale: 1, opacity: 1 }}
            animate={{ left: '85%', top: 60, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.75, delay: i * 0.08, ease: 'easeIn' }}
          >
            <RupeeCoin size={26} />
          </motion.div>
        ))}
      </AnimatePresence>

      {reached && <Celebration />}

      <div className="flex-1 overflow-y-auto scroll-area px-4 pb-[130px]">
        <div className="flex flex-col items-center gap-2 mt-2">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
            <RupeeCoin size={66} />
          </motion.div>
          <p className="text-[#000024] text-[22px] font-semibold mt-1">Great Job! 🎉</p>
          <p className="text-[#858585] text-[14px]">You earned</p>
          <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }} className="text-[#f09900] text-[22px] font-bold">
            +60 coins
          </motion.p>
        </div>

        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ delay: 0.6 }} className="mt-4 bg-[#eaf8f0] rounded px-2.5 py-1.5 overflow-hidden">
          <span className="text-[#00a74c] text-[12px] font-medium">+60 coins added to your balance</span>
        </motion.div>

        <div className="mt-5">
          <ProgressCard progress={progress} animateFill />
        </div>

        <div className="mt-5 bg-[#f7f7f7] rounded-xl p-3">
          <p className="font-semibold text-[14px] text-[#33373d] mb-3">Recommended for you</p>
          <div className="flex flex-col gap-3">
            {RECOMMENDED.map((t) => (
              <TaskRow key={t.id} task={t} selected={selectedTask === t.id} onClick={() => setSelectedTask(t.id)} />
            ))}
          </div>
        </div>
      </div>

      <BottomBar>
        <PrimaryButton onClick={reached ? onDone : onKeepEarning}>
          {reached ? 'Cash out ₹50' : 'Keep earning'}
        </PrimaryButton>
        <button onClick={onDone} className="text-[#3949d3] text-[16px] font-semibold font-outfit">I'm done for now</button>
      </BottomBar>
    </div>
  )
}

/* --- 5. Next-day return --- */
function NextDayScreen({ progress, onContinue, onLater }: { progress: number; onContinue: () => void; onLater: () => void }) {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="relative shrink-0 h-[236px] overflow-hidden" style={{ background: 'linear-gradient(#ffffff, #e6e9ff)' }}>
        <img src={imgSymbolBg} alt="" className="absolute h-[290px] left-[-14px] top-[-13px] w-[436px] max-w-none object-cover opacity-15 pointer-events-none" />
        <div className="absolute left-[255.59px] top-[67.06px] size-[132.606px] flex items-center justify-center">
          <img src={imgCalendar} alt="" className="size-[121.533px] object-cover rotate-[5.49deg] pointer-events-none" />
        </div>
        <div className="absolute left-[15px] top-[74px] w-[239px] flex flex-col gap-5">
          <p className="text-[#000024]">
            <span className="text-[22px]">👋&nbsp;&nbsp;</span>
            <span className="font-bold text-[16px]">Welcome back, Pranita!</span>
          </p>
          <p className="text-[#3646d0] text-[20px] font-semibold leading-[30px]">Your progress is waiting for you</p>
        </div>
        <div className="absolute bottom-0 left-0 w-[390px] h-[64px]">
          <svg className="absolute left-0 w-full" style={{ top: '52.96%' }} height="30.104" viewBox="0 0 390 30.104" preserveAspectRatio="none" fill="white">
            <path d="M70.0249 23.5061C59.0908 23.7792 47.7655 17.6494 37.492 9.30354C24.5634 -1.19925 0 6.84902 0 23.5061V30.104H390C390 16.7 373.759 8.80355 361.882 15.0169C353.117 19.6026 343.533 23.2803 335.07 23.5061C323.71 23.8092 311.124 16.8473 300.337 8.65765C285.285 -2.76921 262.44 -2.71716 246.754 7.82242C234.301 16.1895 218.418 23.5061 200.951 23.5061C181.562 23.5061 163.655 15.96 150.202 8.04124C135.84 -0.412476 116.538 0.0792999 102.907 9.66693C92.7478 16.8125 80.7119 23.2392 70.0249 23.5061Z" />
          </svg>
        </div>
        <div className="absolute inset-x-0 top-0"><StatusBar /></div>
      </div>

      <div className="flex-1 overflow-y-auto scroll-area px-4 pt-7 pb-[130px]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <ProgressCard progress={progress} />
        </motion.div>

        <div className="mt-5 bg-[#f7f7f7] rounded-xl p-3">
          <p className="font-semibold text-[14px] text-[#33373d] mb-3">Pick up where you left off</p>
          <div className="flex flex-col gap-3">
            {RECOMMENDED.map((t) => (
              <div key={t.id} className="w-full flex items-center justify-between rounded-lg border border-[#e0e0e0] bg-white px-2 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="size-9 rounded-full bg-[#3848d2] flex items-center justify-center">
                    {t.icon === 'survey' ? <SurveyIcon /> : <GameIcon />}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-outfit font-semibold text-[15px] text-[#33373d] leading-5">{t.title}</span>
                    <span className="font-outfit text-[13px] text-[#75757d] leading-5">{t.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5"><RupeeCoin size={20} /><span className="font-bold text-[14px] text-[#33373d]">{t.value}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomBar>
        <PrimaryButton onClick={onContinue}>Continue earning</PrimaryButton>
        <button onClick={onLater} className="text-[#3949d3] text-[16px] font-semibold font-outfit">Maybe Later</button>
      </BottomBar>
    </div>
  )
}

/* --- confetti celebration for milestone --- */
function Celebration() {
  const colors = ['#00a74c', '#f0a500', '#3848d2', '#ff7ad5', '#8ab9ff']
  const pieces = Array.from({ length: 40 })
  return (
    <div className="absolute inset-0 z-40 pointer-events-none overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 0.3
        const dur = 1.6 + Math.random() * 1.2
        return (
          <motion.div
            key={i}
            className="absolute top-[-20px]"
            style={{ left: `${left}%`, width: 8, height: 12, background: colors[i % colors.length], borderRadius: 2 }}
            initial={{ y: -20, rotate: 0, opacity: 1 }}
            animate={{ y: 900, rotate: 720, opacity: [1, 1, 0] }}
            transition={{ duration: dur, delay, ease: 'easeIn' }}
          />
        )
      })}
    </div>
  )
}

/* =============================== app shell ============================== */

const variants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('wallet')
  const [progress, setProgress] = useState(0) // ₹ toward next cash-out
  const [cashedAmount, setCashedAmount] = useState(90)
  const [selectedTask, setSelectedTask] = useState<string | null>(null)

  const go = (s: Screen) => setScreen(s)

  const completeTask = () => {
    setProgress((p) => Math.min(GOAL, p + TASK_REWARD))
    go('completed')
  }

  const cashOut = (amount: number) => {
    setCashedAmount(amount)
    setProgress(0)
    go('success')
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#eef1f6] p-4">
      <div
        className="relative bg-white overflow-hidden shadow-2xl"
        style={{ width: 390, height: 800, borderRadius: 44 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            {screen === 'wallet' && <WalletScreen onWithdraw={() => cashOut(90)} />}
            {screen === 'success' && (
              <SuccessScreen
                amount={cashedAmount}
                onNext={() => { setSelectedTask(null); go('task') }}
                onLater={() => go('nextday')}
              />
            )}
            {screen === 'task' && <TaskScreen onComplete={completeTask} onBack={() => go('success')} />}
            {screen === 'completed' && (
              <CompletedScreen
                progress={progress}
                selectedTask={selectedTask}
                setSelectedTask={setSelectedTask}
                onKeepEarning={() => { setSelectedTask(null); go('task') }}
                onDone={() => (progress >= GOAL ? cashOut(GOAL) : go('nextday'))}
              />
            )}
            {screen === 'nextday' && (
              <NextDayScreen
                progress={progress}
                onContinue={() => { setSelectedTask(null); go('task') }}
                onLater={() => go('nextday')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
