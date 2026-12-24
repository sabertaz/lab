import { GM_getValue } from '$'

const FatalErrorLimit = '1'
const NormalErrorLimit = '5'
const ArguableErrorLimit = '10'

const PlayerChoiceColor = '#abc431'
const FatalErrorColor = '#ff0000'
const NormalErrorColor = '#ff5a00'
const ArguableErrorColor = '#845ef7'

const Locales = {
  'en': {
    FatalErrorLimit: `${FatalErrorLimit}% Moves/total`,
    NormalErrorLimit: `${NormalErrorLimit}% Moves/total`,
    ArguableErrorLimit: `${ArguableErrorLimit}% Moves/total`,
  },
  'zh-CN': {
    FatalErrorLimit: `${FatalErrorLimit}% 恶手率`,
    NormalErrorLimit: `${NormalErrorLimit}% 恶手率`,
    ArguableErrorLimit: `${ArguableErrorLimit}% 恶手率`,
  },
}

type Locale = keyof typeof Locales
type LocaleKey = keyof (typeof Locales)[Locale]

const i18n = {
  lang: 'en' as Locale,
  init() {
    const lang = localStorage.getItem('lang') ?? 'en'
    this.setLang(lang as Locale)
  },
  setLang(lang: Locale = 'en') {
    this.lang = lang
  },
  translate(key: LocaleKey) {
    return Locales[this.lang][key]
  },
  t(key: LocaleKey) {
    return this.translate(key)
  },
}

async function waitForElement(targetSelector: string, rootSelector = 'body', wait: number | undefined = undefined) {
  // the root element may not be parsed yet at `document-start`, so look it up every time
  const findTargetElement = () =>
    document.querySelector(rootSelector)?.querySelector(targetSelector)
  // check if the element is already rendered
  const targetElement = findTargetElement()
  if (targetElement) {
    return Promise.resolve(targetElement)
  }
  return new Promise((resolve) => {
    const callback: MutationCallback = function (_mutationList, observer) {
      const targetElement = findTargetElement()
      if (targetElement) {
        // found
        resolve(targetElement)
        // then cancel to watch the element
        observer.disconnect()
      }
    }
    const observer = new MutationObserver(callback)
    // observe the document itself to catch the root element being parsed later
    observer.observe(document, {
      subtree: true,
      childList: true,
    })
    if (wait !== undefined) {
      // if wait is set, then cancel to watch the element to render after wait times
      setTimeout(() => {
        observer.disconnect()
      }, wait)
    }
  })
}

function addTableRow(table: HTMLTableElement, key: string, value: string, color?: string) {
  const tr = table.insertRow()
  const keyCell = tr.insertCell()
  keyCell.textContent = `${key}`
  const valueCell = tr.insertCell()
  valueCell.textContent = `${value}`

  if (color !== undefined) {
    keyCell.style.color = color
    valueCell.style.color = color
  }
}

interface ReviewEntry {
  is_equal: boolean
  actual_index: number
  details: { prob: number }[]
}

interface ReviewData {
  kyokus: { entries: ReviewEntry[] }[]
  total_reviewed: number
}

async function addErrorMetadata() {
  let fatalErrorNum = 0
  let normalErrorNum = 0
  let arguableErrorNum = 0
  const urlParams = new URLSearchParams(window.location.search)
  const dataParam = urlParams.get('data')

  if (dataParam === null) {
    return
  }

  const response = await fetch(dataParam)
  const data = (await response.json()) as { review: ReviewData }
  const reviewData = data.review

  for (const kyokus of reviewData.kyokus) {
    for (const currentPlay of kyokus.entries) {
      const mismatch = !currentPlay.is_equal
      const currentPlayPoint = currentPlay.details[currentPlay.actual_index].prob * 100

      if (mismatch && currentPlayPoint <= Number.parseFloat(FatalErrorLimit)) {
        fatalErrorNum++
      }
      if (mismatch && currentPlayPoint <= Number.parseFloat(NormalErrorLimit)) {
        normalErrorNum++
      }
      if (mismatch && currentPlayPoint <= Number.parseFloat(ArguableErrorLimit)) {
        arguableErrorNum++
      }
    }
  }

  const totalReviewed = reviewData.total_reviewed
  const fatalErrorRate = ((fatalErrorNum / totalReviewed) * 100).toFixed(2)
  const fatalErrorStr = `${fatalErrorNum}/${totalReviewed} = ${fatalErrorRate}%`
  const normalErrorRate = ((normalErrorNum / totalReviewed) * 100).toFixed(2)
  const normalErrorStr = `${normalErrorNum}/${totalReviewed} = ${normalErrorRate}%`
  const arguableErrorRate = ((arguableErrorNum / totalReviewed) * 100).toFixed(2)
  const arguableErrorStr = `${arguableErrorNum}/${totalReviewed} = ${arguableErrorRate}%`

  const metadataTable = document.querySelector<HTMLTableElement>('.about-metadata table')

  if (metadataTable) {
    addTableRow(metadataTable, i18n.t('FatalErrorLimit'), fatalErrorStr, FatalErrorColor)
    addTableRow(metadataTable, i18n.t('NormalErrorLimit'), normalErrorStr, NormalErrorColor)
    addTableRow(metadataTable, i18n.t('ArguableErrorLimit'), arguableErrorStr, ArguableErrorColor)
  }
}

/**
 * @author CiterR (Bilibili at 遥忆酒家七)
 * @link https://www.bilibili.com/video/BV1SWv6eGEnq
 */
function markupPlayerChoice() {
  const actionTrList = document.querySelector<HTMLTableElement>('.opt-info > table:last-child')?.querySelectorAll('tr')
  const actionCardList: (string | number)[] = [] // 第一个是无用项
  const possibilityList: string[] = []

  actionTrList?.forEach((e) => {
    const cardAct = e.querySelector('td:first-child > span')
    let action: string | undefined, card: string | undefined
    if (cardAct != null) {
      action = cardAct.textContent.substring(0, 1) // 获取牌操作
    }

    const cardImg = e.querySelector('td:first-child > span > img')
    if (cardImg != null) {
      const cardURL = cardImg.getAttribute('src')
      card = cardURL?.substring(cardURL.lastIndexOf('/') + 1, cardURL.lastIndexOf('.')) // 获取出牌选择
    }

    actionCardList.push(action! + card!)

    const possibilityTr = e.querySelector('td:last-child')
    if (possibilityTr!.textContent !== 'P') {
      possibilityList.push(possibilityTr!.textContent) // 获取概率数据
    }
  })

  // 获取玩家选择和 Mortal 一选
  const actionCard: (string | number)[] = []
  const mainActionSpan = document.querySelectorAll('.opt-info > table:first-child span')
  mainActionSpan.forEach((e) => {
    const action = e.textContent?.substring(0, 1) // 操作
    let card: string | undefined
    const cardImg = e.querySelector('img')
    if (cardImg != null) {
      const cardURL = cardImg.getAttribute('src')
      card = cardURL?.substring(cardURL.lastIndexOf('/') + 1, cardURL.lastIndexOf('.')) // 牌张
    }
    actionCard.push(action + card!)
  })

  let possibilityPlayer = 0
  let playerSelect = 0

  // 给玩家选择进行标记
  for (let i = 1; i < actionCardList.length; i++) {
    if (actionCardList[i] === actionCard[0]) {
      actionTrList![i].style.background = PlayerChoiceColor
      possibilityPlayer = Number.parseFloat(possibilityList[i - 1])
      playerSelect = i - 1
      break
    }
  }

  // 判断恶手并标红, 橙, 紫, 绿.
  if (actionCard[0] !== actionCard[1]) {
    if (possibilityPlayer <= Number.parseFloat(FatalErrorLimit)) {
      actionTrList![playerSelect + 1].style.background = FatalErrorColor
    } else if (possibilityPlayer <= Number.parseFloat(NormalErrorLimit)) {
      actionTrList![playerSelect + 1].style.background = NormalErrorColor
    } else if (possibilityPlayer <= Number.parseFloat(ArguableErrorLimit)) {
      actionTrList![playerSelect + 1].style.background = ArguableErrorColor
    }
  }
}

/**
 * @author CiterR (Bilibili at 遥忆酒家七)
 * @link https://www.bilibili.com/video/BV1SWv6eGEnq
 */
function startMortalOptionObserver() {
  // 关闭状态时不设置监听
  const optState = GM_getValue('mortalOptionState', true)
  if (!optState) {
    return
  }

  // 设置 Mortal 选项更新监听
  const observer = new MutationObserver(
    () => {
      markupPlayerChoice()
    },
  )
  const optionTable = document.querySelector('.opt-info')
  if (optionTable) {
    observer.observe(optionTable, { childList: true })
  }
}

// 默认勾选 Rating
waitForElement('[name="show-rating"]').then(() => {
  document.querySelectorAll<HTMLInputElement>('[name="show-rating"]').forEach((el) => {
    el.checked = true
  })
}).catch(console.error)

waitForElement('.about-metadata table').then(async () => {
  i18n.init()
  startMortalOptionObserver()
  return addErrorMetadata()
}).then(() => {
  document.querySelector<HTMLDialogElement>('#about-modal')?.showModal()
}).catch(console.error)
