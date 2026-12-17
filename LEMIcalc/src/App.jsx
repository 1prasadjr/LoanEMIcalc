import { useState } from 'react'
import './App.css'

const translations = {
  en: {
    tagline: 'Financial Guidance & Planning',
    calculator: 'EMI Calculator',
    about: 'About',
    language: 'हिन्दी',
    eyebrow: 'Loan Planning Tool',
    title: 'Loan EMI Calculator',
    intro:
      'Estimate your monthly installment and total interest cost in seconds, with clear guidance to help you plan your repayment comfortably.',
    parameters: 'Loan Parameters',
    parameterHint: 'Enter exact values or use the sliders to adjust your loan terms.',
    instant: 'Instant Estimate',
    amount: 'Loan Amount (₹)',
    interestRate: 'Interest Rate (% p.a.)',
    tenure: 'Loan Tenure',
    years: 'Years',
    months: 'Months',
    allowed: 'Allowed',
    perAnnum: 'per annum',
    reset: 'Reset Defaults',
    credit: 'Get Free Credit Assistance',
    monthlyEmi: 'Monthly EMI',
    repayment: 'Repayment Breakdown',
    principal: 'Principal',
    interest: 'Interest',
    principalAmount: 'Principal Amount',
    totalInterest: 'Total Interest Payable',
    totalPayable: 'Total Amount Payable',
    estimated: 'Estimated monthly repayment at',
    invalid: 'Invalid input',
    checkInputs: 'Please check your inputs',
    fixInputs:
      'Correct the highlighted fields below to view your Monthly EMI and Total Interest.',
    validAmount: 'Please enter a valid loan amount.',
    amountRange: 'Enter a loan amount between ₹50,000 and ₹1,00,00,000.',
    validRate: 'Please enter a valid interest rate.',
    rateRange: 'Enter an interest rate between 1% and 36%.',
    wholeTenure: 'Please enter a whole number for loan tenure.',
    yearsRange: 'Enter a tenure between 1 and 30 years.',
    monthsRange: 'Enter a tenure between 6 and 360 months.',
    fixValues: 'Fix the highlighted input values to calculate your EMI.',
    footer:
      '© 2026 Credit Samadhaan. Estimates are for financial planning purposes; final terms depend on lender approval.',
    creditRepair: 'Credit Repair',
    amountSlider: 'Loan Amount slider',
    rateSlider: 'Interest Rate slider',
    tenureSlider: 'Loan Tenure slider',
    tenureUnit: 'Tenure unit',
    principalInterestRatio: 'Principal versus total interest ratio',
    yearShort: 'Yr',
    yearsShort: 'Yrs',
    monthShort: 'Mo',
    monthsShort: 'Mos',
  },
  hi: {
    tagline: 'वित्तीय मार्गदर्शन और योजना',
    calculator: 'ईएमआई कैलकुलेटर',
    about: 'परिचय',
    language: 'English',
    eyebrow: 'ऋण योजना टूल',
    title: 'लोन ईएमआई कैलकुलेटर',
    intro:
      'अपनी मासिक किस्त और कुल ब्याज का अनुमान तुरंत पाएं और आसानी से पुनर्भुगतान की योजना बनाएं।',
    parameters: 'लोन की जानकारी',
    parameterHint: 'सटीक मान दर्ज करें या लोन की अवधि बदलने के लिए स्लाइडर का उपयोग करें।',
    instant: 'तुरंत अनुमान',
    amount: 'लोन राशि (₹)',
    interestRate: 'ब्याज दर (% वार्षिक)',
    tenure: 'लोन की अवधि',
    years: 'वर्ष',
    months: 'महीने',
    allowed: 'सीमा',
    perAnnum: 'प्रति वर्ष',
    reset: 'डिफ़ॉल्ट रीसेट करें',
    credit: 'मुफ़्त क्रेडिट सहायता पाएं',
    monthlyEmi: 'मासिक ईएमआई',
    repayment: 'भुगतान का विवरण',
    principal: 'मूलधन',
    interest: 'ब्याज',
    principalAmount: 'मूलधन राशि',
    totalInterest: 'कुल देय ब्याज',
    totalPayable: 'कुल देय राशि',
    estimated: 'अनुमानित मासिक भुगतान दर',
    invalid: 'अमान्य जानकारी',
    checkInputs: 'कृपया दर्ज की गई जानकारी जांचें',
    fixInputs:
      'मासिक ईएमआई और कुल ब्याज देखने के लिए नीचे हाइलाइट किए गए मान ठीक करें।',
    validAmount: 'कृपया लोन की सही राशि दर्ज करें।',
    amountRange: '₹50,000 और ₹1,00,00,000 के बीच लोन राशि दर्ज करें।',
    validRate: 'कृपया ब्याज दर दर्ज करें।',
    rateRange: '1% और 36% के बीच ब्याज दर दर्ज करें।',
    wholeTenure: 'लोन की अवधि पूरी संख्या में दर्ज करें।',
    yearsRange: '1 और 30 वर्ष के बीच अवधि दर्ज करें।',
    monthsRange: '6 और 360 महीने के बीच अवधि दर्ज करें।',
    fixValues: 'ईएमआई की गणना के लिए हाइलाइट किए गए मान ठीक करें।',
    footer:
      '© 2026 Credit Samadhaan. यह अनुमान वित्तीय योजना के लिए है; अंतिम शर्तें ऋणदाता की मंज़ूरी पर निर्भर करती हैं।',
    creditRepair: 'क्रेडिट सुधार',
    amountSlider: 'लोन राशि स्लाइडर',
    rateSlider: 'ब्याज दर स्लाइडर',
    tenureSlider: 'लोन अवधि स्लाइडर',
    tenureUnit: 'अवधि की इकाई',
    principalInterestRatio: 'मूलधन और कुल ब्याज का अनुपात',
    yearShort: 'वर्ष',
    yearsShort: 'वर्ष',
    monthShort: 'माह',
    monthsShort: 'माह',
  },
}

const DEFAULT_VALUES = { amount: '1250000', rate: '10.5', tenure: '5' }
const AMOUNT_LIMITS = { min: 50000, max: 10000000 }
const RATE_LIMITS = { min: 1, max: 36 }
const TENURE_LIMITS = {
  years: { min: 1, max: 30 },
  months: { min: 6, max: 360 },
}

function formatCurrency(value) {
  return `₹${Math.round(value).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    useGrouping: true,
  })}`
}

function getAmountError(value, text) {
  const amount = Number(value)

  if (value.trim() === '' || !Number.isFinite(amount)) {
    return text.validAmount
  }
  if (amount < AMOUNT_LIMITS.min || amount > AMOUNT_LIMITS.max) {
    return text.amountRange
  }

  return ''
}

function getRateError(value, text) {
  const rate = Number(value)

  if (value.trim() === '' || !Number.isFinite(rate)) {
    return text.validRate
  }
  if (rate < RATE_LIMITS.min || rate > RATE_LIMITS.max) {
    return text.rateRange
  }

  return ''
}

function getTenureError(value, unit, text) {
  const tenure = Number(value)
  const limits = TENURE_LIMITS[unit]

  if (
    value.trim() === '' ||
    !Number.isFinite(tenure) ||
    !Number.isInteger(tenure)
  ) {
    return text.wholeTenure
  }
  if (tenure < limits.min || tenure > limits.max) {
    return unit === 'years' ? text.yearsRange : text.monthsRange
  }

  return ''
}

function calculateLoanSummary(amount, rate, tenure, tenureUnit) {
  const principal = Number(amount)
  const annualRate = Number(rate)
  const loanTenure = Number(tenure)
  const months = tenureUnit === 'years' ? loanTenure * 12 : loanTenure
  const monthlyRate = annualRate / 12 / 100
  const monthlyEmi =
    monthlyRate === 0
      ? principal / months
      : (principal *
          monthlyRate *
          (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1)
  const totalPayable = monthlyEmi * months
  const totalInterest = totalPayable - principal
  const principalPercent =
    totalPayable > 0 ? (principal / totalPayable) * 100 : 100

  return {
    monthlyEmi,
    months,
    totalPayable,
    totalInterest,
    principalPercent,
    interestPercent: Math.max(0, 100 - principalPercent),
  }
}

function App() {
  const [language, setLanguage] = useState('en')
  const [amount, setAmount] = useState(DEFAULT_VALUES.amount)
  const [rate, setRate] = useState(DEFAULT_VALUES.rate)
  const [tenure, setTenure] = useState(DEFAULT_VALUES.tenure)
  const [tenureUnit, setTenureUnit] = useState('years')
  const text = translations[language]
  const amountValue = Number(amount)
  const rateValue = Number(rate)
  const tenureValue = Number(tenure)
  const tenureLimits = TENURE_LIMITS[tenureUnit]
  const amountError = getAmountError(amount, text)
  const rateError = getRateError(rate, text)
  const tenureError = getTenureError(tenure, tenureUnit, text)
  const isValid = !amountError && !rateError && !tenureError
  const result = isValid
    ? calculateLoanSummary(amount, rate, tenure, tenureUnit)
    : null

  function changeTenureUnit(nextUnit) {
    if (nextUnit === tenureUnit) return
    const currentValue =
      Number(tenure) || (tenureUnit === 'years' ? 5 : 60)
    const converted =
      nextUnit === 'months'
        ? Math.min(
            TENURE_LIMITS.months.max,
            Math.max(
              TENURE_LIMITS.months.min,
              Math.round(currentValue * 12),
            ),
          )
        : Math.min(
            TENURE_LIMITS.years.max,
            Math.max(
              TENURE_LIMITS.years.min,
              Math.round(currentValue / 12),
            ),
          )
    setTenureUnit(nextUnit)
    setTenure(String(converted))
  }

  function resetDefaults() {
    setAmount(DEFAULT_VALUES.amount)
    setRate(DEFAULT_VALUES.rate)
    setTenureUnit('years')
    setTenure(DEFAULT_VALUES.tenure)
  }

  function clampSliderValue(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || min))
  }

  const amountAllowed = `${text.allowed}: ₹50,000 – ₹1,00,00,000`
  const rateAllowed = `${text.allowed}: 1.0% – 36.0% ${text.perAnnum}`
  const tenureAllowed =
    tenureUnit === 'years'
      ? `${text.allowed}: 1 – 30 ${text.years}`
      : `${text.allowed}: 6 – 360 ${text.months}`
  const tenureShort =
    tenureUnit === 'years'
      ? tenureValue === 1
        ? text.yearShort
        : text.yearsShort
      : tenureValue === 1
        ? text.monthShort
        : text.monthsShort
  const tenureMinLabel =
    tenureUnit === 'years' ? text.yearShort : text.monthShort
  const tenureMaxLabel =
    tenureUnit === 'years' ? text.yearsShort : text.monthsShort

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Credit Samadhaan">
            <span className="brand-mark material-symbols-outlined" aria-hidden="true">
              verified_user
            </span>
            <span className="brand-copy">
              <span className="brand-name">Credit Samadhaan</span>
              <span className="brand-tagline">{text.tagline}</span>
            </span>
          </a>
          <nav className="main-nav" aria-label="Primary">
            <a className="active" href="#calculator">
              {text.calculator}
            </a>
            <a href="#about">{text.about}</a>
          </nav>
          <button
            className="language-button"
            type="button"
            onClick={() => setLanguage((current) => (current === 'en' ? 'hi' : 'en'))}
            aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
          >
            {text.language}
          </button>
        </div>
      </header>

      <main id="calculator" className="page-main">
        <section className="page-container">
          <div className="page-intro">
            <span className="eyebrow">{text.eyebrow}</span>
            <h1>{text.title}</h1>
            <p>{text.intro}</p>
          </div>

          <div className="calculator-grid">
            <article className="card loan-card">
              <header className="card-heading">
                <div>
                  <h2>{text.parameters}</h2>
                  <p>{text.parameterHint}</p>
                </div>
                <span className="estimate-badge">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    lock
                  </span>
                  {text.instant}
                </span>
              </header>

              {!isValid && (
                <div className="validation-banner" role="alert">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    error
                  </span>
                  <div>
                    <strong>{text.checkInputs}</strong>
                    <p>{text.fixInputs}</p>
                  </div>
                </div>
              )}

              <form className="loan-form" onSubmit={(event) => event.preventDefault()}>
                <div className="form-field">
                  <div className="field-heading">
                    <label htmlFor="amount">{text.amount}</label>
                    <div className="input-wrap currency-input">
                      <span aria-hidden="true">₹</span>
                      <input
                        id="amount"
                        type="number"
                        min={AMOUNT_LIMITS.min}
                        max={AMOUNT_LIMITS.max}
                        step="10000"
                        inputMode="numeric"
                        value={amount}
                        aria-invalid={Boolean(amountError)}
                        aria-describedby="amount-hint amount-error"
                        onChange={(event) => setAmount(event.target.value)}
                      />
                    </div>
                  </div>
                  <input
                    className="range-input"
                    type="range"
                    min={AMOUNT_LIMITS.min}
                    max={AMOUNT_LIMITS.max}
                    step="10000"
                    value={clampSliderValue(
                      amount,
                      AMOUNT_LIMITS.min,
                      AMOUNT_LIMITS.max,
                    )}
                    aria-label={text.amountSlider}
                    onChange={(event) => setAmount(event.target.value)}
                  />
                  <div className="range-meta">
                    <span>₹50,000</span>
                    <span id="amount-hint">{amountAllowed}</span>
                    <span>₹1 Cr</span>
                  </div>
                  {amountError && <p className="field-error" id="amount-error">{amountError}</p>}
                </div>

                <div className="form-field separated-field">
                  <div className="field-heading">
                    <label htmlFor="rate">{text.interestRate}</label>
                    <div className="input-wrap suffix-input">
                      <input
                        id="rate"
                        type="number"
                        min={RATE_LIMITS.min}
                        max={RATE_LIMITS.max}
                        step="0.1"
                        inputMode="decimal"
                        value={rate}
                        aria-invalid={Boolean(rateError)}
                        aria-describedby="rate-hint rate-error"
                        onChange={(event) => setRate(event.target.value)}
                      />
                      <span aria-hidden="true">%</span>
                    </div>
                  </div>
                  <input
                    className="range-input"
                    type="range"
                    min={RATE_LIMITS.min}
                    max={RATE_LIMITS.max}
                    step="0.1"
                    value={clampSliderValue(
                      rate,
                      RATE_LIMITS.min,
                      RATE_LIMITS.max,
                    )}
                    aria-label={text.rateSlider}
                    onChange={(event) => setRate(event.target.value)}
                  />
                  <div className="range-meta">
                    <span>1%</span>
                    <span id="rate-hint">{rateAllowed}</span>
                    <span>36%</span>
                  </div>
                  {rateError && <p className="field-error" id="rate-error">{rateError}</p>}
                </div>

                <div className="form-field separated-field tenure-field">
                  <div className="field-heading tenure-heading">
                    <div className="tenure-label-group">
                      <label htmlFor="tenure">{text.tenure}</label>
                      <div className="unit-toggle" role="group" aria-label={text.tenureUnit}>
                        <button
                          className={tenureUnit === 'years' ? 'selected' : ''}
                          type="button"
                          aria-pressed={tenureUnit === 'years'}
                          onClick={() => changeTenureUnit('years')}
                        >
                          {text.years}
                        </button>
                        <button
                          className={tenureUnit === 'months' ? 'selected' : ''}
                          type="button"
                          aria-pressed={tenureUnit === 'months'}
                          onClick={() => changeTenureUnit('months')}
                        >
                          {text.months}
                        </button>
                      </div>
                    </div>
                    <div className="input-wrap suffix-input tenure-input">
                      <input
                        id="tenure"
                        type="number"
                        min={tenureLimits.min}
                        max={tenureLimits.max}
                        step="1"
                        inputMode="numeric"
                        value={tenure}
                        aria-invalid={Boolean(tenureError)}
                        aria-describedby="tenure-hint tenure-error"
                        onChange={(event) => setTenure(event.target.value)}
                      />
                      <span aria-hidden="true">{tenureShort}</span>
                    </div>
                  </div>
                  <input
                    className="range-input"
                    type="range"
                    min={tenureLimits.min}
                    max={tenureLimits.max}
                    step="1"
                    value={clampSliderValue(
                      tenure,
                      tenureLimits.min,
                      tenureLimits.max,
                    )}
                    aria-label={text.tenureSlider}
                    onChange={(event) => setTenure(event.target.value)}
                  />
                  <div className="range-meta">
                    <span>
                      {tenureLimits.min} {tenureMinLabel}
                    </span>
                    <span id="tenure-hint">{tenureAllowed}</span>
                    <span>
                      {tenureLimits.max} {tenureMaxLabel}
                    </span>
                  </div>
                  {tenureError && <p className="field-error" id="tenure-error">{tenureError}</p>}
                </div>

                <div className="form-actions">
                  <button className="reset-button" type="button" onClick={resetDefaults}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      refresh
                    </span>
                    {text.reset}
                  </button>
                  <a className="credit-link" href="#about">
                    {text.credit}
                    <span className="material-symbols-outlined" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </form>
            </article>

            <article className="card summary-card" aria-live="polite">
              <section className="emi-highlight">
                <div className="emi-topline">
                  <span className="summary-eyebrow">{text.monthlyEmi}</span>
                  <span className="tenure-pill">
                    {result ? result.months : '—'} {text.months}
                  </span>
                </div>
                <p className="emi-value">
                  {result ? formatCurrency(result.monthlyEmi) : '—'}
                </p>
                <p className="emi-note">
                  {result
                    ? `${text.estimated} ${rateValue.toFixed(1)}% p.a.`
                    : text.fixValues}
                </p>
              </section>

              <section className="breakdown">
                <div className="breakdown-heading">
                  <h3>{text.repayment}</h3>
                  <span>
                    {result ? `${result.interestPercent.toFixed(1)}% ${text.interest}` : '—'}
                  </span>
                </div>
                <div
                  className="ratio-bar"
                  role="img"
                  aria-label={text.principalInterestRatio}
                >
                  <span
                    className="principal-bar"
                    style={{ width: `${result?.principalPercent ?? 100}%` }}
                  />
                  <span
                    className="interest-bar"
                    style={{ width: `${result?.interestPercent ?? 0}%` }}
                  />
                </div>
                <div className="legend">
                  <span>
                    <i className="legend-dot principal-dot" />
                    {text.principal} (
                    {result ? `${result.principalPercent.toFixed(1)}%` : '0%'})
                  </span>
                  <span>
                    <i className="legend-dot interest-dot" />
                    {text.interest} (
                    {result ? `${result.interestPercent.toFixed(1)}%` : '0%'})
                  </span>
                </div>
              </section>

              <dl className="totals">
                <div>
                  <dt>{text.principalAmount}</dt>
                  <dd>{result ? formatCurrency(amountValue) : '—'}</dd>
                </div>
                <div>
                  <dt>{text.totalInterest}</dt>
                  <dd className="interest-total">
                    {result ? formatCurrency(result.totalInterest) : '—'}
                  </dd>
                </div>
                <div className="grand-total">
                  <dt>{text.totalPayable}</dt>
                  <dd>
                    {result ? formatCurrency(result.totalPayable) : '—'}
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </section>
      </main>

      <footer id="about" className="site-footer">
        <div className="footer-inner">
          <p>{text.footer}</p>
          <nav aria-label="Footer">
            <a href="#calculator">{text.calculator}</a>
            <a href="#about">{text.creditRepair}</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
