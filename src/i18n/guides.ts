import type { GuidePage, Lang } from '../config/site';
import { emiExample } from '../lib/finance';

type GuideCopy = {
  heading: string;
  title: string;
  label: string;
  summary: string;
  sections: [heading: string, paragraph: string][];
};

export const guides: Record<Lang, Record<GuidePage, GuideCopy>> = {
  en: {
    'personal-loan-enquiry': {
      heading: 'How to enquire about a personal loan in India',
      title: 'Personal Loan Enquiry in India',
      label: 'Personal loan enquiry guide',
      summary: 'See how to send a personal loan enquiry with PaisaRaah, what happens on the callback and what to ask before applying to a lender.',
      sections: [
        ['What you need to send an enquiry', 'Enter your name and an Indian mobile number where you can be reached. Add an email address if you want another way to hear back. Read the Privacy Policy and give consent for this enquiry before submitting. You can send it without an email address.'],
        ['What happens on the callback', 'The PaisaRaah team can discuss available loan options and what you’re looking for. Have a rough amount in mind and think about a monthly payment you could keep up with. Ask for the lender’s name, the annual rate, APR where applicable, fees, how much you would receive and the total repayment.'],
        ['When documents may be needed', 'The lender decides what it needs to check if you choose to apply. That might include proof of identity, address or income. Use a channel you have independently verified with the lender. Keep Aadhaar, PAN, account details, salary documents and OTPs out of the enquiry form.'],
        ['What an enquiry commits you to', 'An enquiry is free and does not commit you to borrowing. The lender makes the approval decision. You can wait for written terms, ask for clarification or decline. You can withdraw callback consent through our Contact page.'],
      ],
    },
    'personal-loan-emi-calculator': {
      heading: 'Personal loan EMI calculator',
      title: 'Personal Loan EMI Calculator in India',
      label: 'Personal loan EMI calculator',
      summary: 'Estimate personal loan EMI, total interest and repayment with PaisaRaah. Try the ₹30,000 and ₹1 lakh examples or enter your own figures.',
      sections: [
        ['How to enter an example', 'Enter the amount you want to model in rupees, the annual interest rate as a percentage and the term in months. For a two-year loan, enter 24 months. Adjust one input at a time to see how it changes both the instalment and the total repayment.'],
        ['How to calculate personal loan EMI', 'EMI means equated monthly instalment. For a fixed-rate loan on a reducing balance, the formula is EMI = P × r ÷ [1 − (1 + r)⁻ⁿ]. P is the loan amount, n is the number of monthly instalments and r is the annual percentage interest rate divided by 1,200. At zero interest, divide the loan amount by the number of months.'],
        ['What changes with a longer term', 'For the same amount and a positive fixed rate, spreading repayments over more months generally reduces the monthly instalment and increases the total interest. Compare the monthly amount with the total cost so you can see the trade-off.'],
        ['How to use a lender’s quote', 'Use the quoted annual interest rate for this estimate. APR is an annualised measure of cost that can include charges, so compare it using the lender’s disclosure. This calculator excludes fees and taxes. Check the actual repayment schedule and total payable before deciding.'],
      ],
    },
    'personal-loan-interest-rates': {
      heading: 'Personal loan interest rates, APR and fees',
      title: 'Personal Loan Interest Rates, APR and Fees',
      label: 'Personal loan rates and fees',
      summary: 'Compare personal loan interest, APR and fees. See what reaches your account after a processing fee and what to look for in a Key Facts Statement.',
      sections: [
        ['Why rates can differ', 'The available interest rate depends on the lender, its offer and how it assesses your eligibility. For a comparison you can use, ask each lender for a quote based on the same amount and repayment term. Find out if the rate is fixed or can change.'],
        ['Annual interest rate and APR', 'The annual interest rate helps determine interest on the balance. APR describes the annualised cost of credit and can include fees and other applicable charges. Read the rates alongside the lender’s written cost breakdown and repayment schedule.'],
        ['Costs to ask about', 'Ask how the processing fee is calculated, whether tax or other charges apply, and whether an amount is deducted before the funds reach you. Check the conditions for missed payments, paying extra instalments or closing the loan early.'],
        ['Compare what you receive and what you repay', 'Line up the amount you would receive, monthly EMI, term and total repayment. Ask for the lender’s Key Facts Statement where applicable. Use the calculator to see how changes in rate and term could affect your budget, then check the lender’s actual schedule before accepting.'],
      ],
    },
    'personal-loan-documents': {
      heading: 'Personal loan documents for salaried employees',
      title: 'Personal Loan Documents for Salaried Employees',
      label: 'Personal loan documents checklist',
      summary: 'Applying for a personal loan in India? Salaried employees may be asked for identity and address proof, recent salary slips and bank statements that show salary credits.',
      sections: [
        ['How many salary slips and bank statements do you need?', 'Ask the lender for its current checklist before downloading statements or requesting older payslips. The number of months can vary by lender and application type. Check whether the account statement needs to show monthly salary credits.'],
        ['What if you’ve recently changed jobs?', 'Ask which employment and income documents the lender accepts for a recent job change. If you have only one payslip from your new employer, confirm whether the lender needs earlier payslips or separate employment proof.'],
        ['Do you need documents to enquire with PaisaRaah?', 'To request a callback, share your name, Indian mobile number and contact consent. Email is optional. If you later apply, confirm the lender’s official channel and share any required documents directly through it.'],
      ],
    },
  },
  hi: {
    'personal-loan-enquiry': {
      heading: 'भारत में पर्सनल लोन के बारे में कैसे पूछें?',
      title: 'भारत में पर्सनल लोन की पूछताछ',
      label: 'पर्सनल लोन की पूछताछ',
      summary: 'जानें कि PaisaRaah पर पर्सनल लोन की पूछताछ कैसे भेजें, कॉल पर क्या होगा और ऋणदाता को आवेदन देने से पहले क्या पूछें।',
      sections: [
        ['पूछताछ भेजने के लिए क्या चाहिए?', 'अपना नाम और वह भारतीय मोबाइल नंबर दें जिस पर आपसे बात हो सके। चाहें तो ईमेल पता भी दें। गोपनीयता नीति पढ़ें, इस पूछताछ के लिए संपर्क की सहमति दें और फ़ॉर्म भेजें। ईमेल के बिना भी पूछताछ भेज सकते हैं।'],
        ['फ़ोन पर क्या पूछें?', 'PaisaRaah की टीम उपलब्ध विकल्पों और आपकी ज़रूरत के बारे में बात कर सकती है। अंदाज़ा रखें कि कितनी रकम चाहिए और हर महीने कितनी किस्त दे पाएँगे। ऋणदाता का नाम, सालाना ब्याज, लागू APR, शुल्क, खाते में आने वाली रकम और कुल भुगतान पूछें।'],
        ['दस्तावेज़ कब देने पड़ सकते हैं?', 'अगर आप आगे आवेदन करते हैं, तो ऋणदाता तय करता है कि कौन-से पहचान, पते या आय के दस्तावेज़ चाहिए। भेजने से पहले ऋणदाता का अधिकृत माध्यम जाँचें। आवेदन के कागज़, आधार, पैन, खाते की जानकारी या OTP इस पूछताछ फ़ॉर्म में न दें।'],
        ['पूछताछ के बाद आपका फ़ैसला', 'पूछताछ मुफ़्त है और उसके बाद लोन लेने की कोई बाध्यता नहीं है। मंज़ूरी का फ़ैसला ऋणदाता करता है। आप लिखित शर्तों का इंतज़ार कर सकते हैं, सवाल पूछ सकते हैं या ऑफर मना कर सकते हैं। कॉलबैक की सहमति वापस लेने के लिए संपर्क पेज देखें।'],
      ],
    },
    'personal-loan-emi-calculator': {
      heading: 'पर्सनल लोन ईएमआई कैलकुलेटर',
      title: 'पर्सनल लोन ईएमआई कैलकुलेटर',
      label: 'पर्सनल लोन ईएमआई कैलकुलेटर',
      summary: 'PaisaRaah पर ₹30,000 और ₹1 लाख के पर्सनल लोन की मासिक किस्त देखें। अपनी रकम, ब्याज और अवधि डालकर कुल ब्याज और भुगतान का अनुमान लगाएँ।',
      sections: [
        ['अपना उदाहरण कैसे डालें?', 'रुपये में लोन की रकम, प्रतिशत में सालाना ब्याज और महीनों में अवधि भरें। दो साल के लिए 24 महीने डालें। एक बार में एक आंकड़ा बदलकर देखें कि मासिक किस्त और कुल भुगतान पर क्या असर पड़ता है।'],
        ['पर्सनल लोन की ईएमआई कैसे निकालें?', 'ईएमआई का मतलब बराबर मासिक किस्त है। घटती बकाया रकम पर स्थिर ब्याज दर हो तो फ़ॉर्मूला है EMI = P × r ÷ [1 − (1 + r)⁻ⁿ]। P लोन की रकम है, n मासिक किस्तों की संख्या है और r सालाना ब्याज दर के प्रतिशत को 1,200 से भाग देने पर मिलता है। ब्याज शून्य हो तो लोन की रकम को महीनों से बाँटें।'],
        ['लंबी अवधि का क्या असर होता है?', 'रकम और स्थिर ब्याज दर समान हों, तो ज़्यादा महीनों में चुकाने से मासिक किस्त अक्सर घटती है और कुल ब्याज बढ़ता है। हर महीने की किस्त और पूरे लोन की लागत दोनों देखकर फ़ैसला करें।'],
        ['ऋणदाता का ऑफर कैसे देखें?', 'अनुमान के लिए ऋणदाता की बताई सालाना ब्याज दर डालें। APR में शुल्क भी शामिल हो सकते हैं। इसकी तुलना ऋणदाता की लिखित जानकारी से करें। कैलकुलेटर में शुल्क और टैक्स शामिल नहीं हैं। स्वीकार करने से पहले असली किस्तों का शेड्यूल और कुल भुगतान देखें।'],
      ],
    },
    'personal-loan-interest-rates': {
      heading: 'पर्सनल लोन की ब्याज दर, APR और शुल्क',
      title: 'पर्सनल लोन की ब्याज दर, APR और शुल्क',
      label: 'पर्सनल लोन की दर और शुल्क',
      summary: 'सालाना ब्याज, APR, प्रोसेसिंग फ़ीस और कुल भुगतान का फ़र्क समझें, ताकि पर्सनल लोन के ऑफर की तुलना कर सकें।',
      sections: [
        ['ब्याज दर क्यों बदलती है?', 'मिलने वाली दर ऋणदाता, उसके ऑफर और आपकी पात्रता की जाँच पर निर्भर करती है। तुलना के लिए हर ऋणदाता से एक ही रकम और अवधि का ऑफर माँगें। पूछें कि ब्याज दर पूरी अवधि के लिए तय है या बदल सकती है।'],
        ['सालाना ब्याज और APR का फ़र्क', 'सालाना ब्याज दर से बची हुई रकम पर लगने वाला ब्याज तय करने में मदद मिलती है। सालाना कुल लागत दर यानी APR में शुल्क और दूसरे लागू खर्च भी शामिल हो सकते हैं। पूरी तुलना के लिए लिखित लागत और किस्तों का शेड्यूल साथ में पढ़ें।'],
        ['किन शुल्कों के बारे में पूछें?', 'प्रोसेसिंग फ़ीस कैसे तय होती है, उस पर टैक्स या दूसरे शुल्क लगते हैं या नहीं, और पैसे खाते में आने से पहले क्या कटेगा, यह पूछें। देर से किस्त देने, तय रकम से ज़्यादा चुकाने या समय से पहले लोन बंद करने की शर्तें भी देखें।'],
        ['कितना मिलेगा और कितना लौटाना होगा?', 'खाते में आने वाली रकम, मासिक किस्त, अवधि और कुल भुगतान की तुलना करें। लागू होने पर ऋणदाता से Key Facts Statement माँगें। कैलकुलेटर में ब्याज और अवधि बदलकर बजट का अंदाज़ा लगाएँ, फिर स्वीकार करने से पहले ऋणदाता का वास्तविक भुगतान शेड्यूल देखें।'],
      ],
    },
    'personal-loan-documents': {
      heading: 'नौकरीपेशा लोगों के पर्सनल लोन के दस्तावेज़',
      title: 'नौकरीपेशा लोगों के लिए पर्सनल लोन के दस्तावेज़',
      label: 'पर्सनल लोन के दस्तावेज़ों की सूची',
      summary: 'भारत में पर्सनल लोन के लिए नौकरीपेशा लोगों से पहचान और पते का प्रमाण, हाल की सैलरी स्लिप और सैलरी जमा दिखाने वाला बैंक स्टेटमेंट माँगा जा सकता है।',
      sections: [
        ['कितने महीनों की सैलरी स्लिप और बैंक स्टेटमेंट चाहिए?', 'बैंक स्टेटमेंट निकालने या पुरानी सैलरी स्लिप माँगने से पहले ऋणदाता से उसकी सूची लें। कितने महीनों के दस्तावेज़ चाहिए, यह ऋणदाता और आवेदन के प्रकार पर निर्भर करता है। पूछें कि स्टेटमेंट में हर महीने की सैलरी जमा दिखनी चाहिए या नहीं।'],
        ['अगर आपने हाल में नौकरी बदली है तो?', 'ऋणदाता से पूछें कि नई नौकरी के लिए आय और नौकरी के कौन-से प्रमाण मान्य हैं। अगर नए नियोक्ता की सिर्फ़ एक सैलरी स्लिप है, तो पूछें कि पिछली नौकरी की स्लिप या नौकरी का अलग प्रमाण भी चाहिए या नहीं।'],
        ['क्या PaisaRaah पर पूछताछ के लिए दस्तावेज़ चाहिए?', 'कॉलबैक के लिए अपना नाम, भारतीय मोबाइल नंबर और संपर्क की सहमति दें। ईमेल देना वैकल्पिक है। बाद में आवेदन करें तो ऋणदाता का आधिकारिक माध्यम जाँचकर ज़रूरी दस्तावेज़ वहीं भेजें।'],
      ],
    },
  },
};

export const loanDocumentChecklist: Record<Lang, { heading: string; items: [string, string][]; sources: string; lenderLinks: string }> = {
  en: {
    heading: 'Personal loan document checklist',
    items: [
      ['Identity and address proof', 'Check what the lender accepts. Options may include a passport, driving licence or voter ID.'],
      ['Salary slips', 'Gather recent payslips and check the period the lender asks for.'],
      ['Bank statements', 'Use the account where your salary is deposited if the lender asks to verify salary credits.'],
      ['Other documents', 'Confirm whether the lender wants PAN, Form 16 or separate proof of employment.'],
    ],
    sources: 'Check lender documentation',
    lenderLinks: 'Requirements can vary. These are official checklists from two lenders.',
  },
  hi: {
    heading: 'पर्सनल लोन के दस्तावेज़ों की सूची',
    items: [
      ['पहचान और पते का प्रमाण', 'पूछें कि ऋणदाता किन दस्तावेज़ों को मानता है। इनमें पासपोर्ट, ड्राइविंग लाइसेंस या वोटर आईडी शामिल हो सकते हैं।'],
      ['सैलरी स्लिप', 'हाल की स्लिप रखें और पूछें कि कितने महीनों की स्लिप चाहिए।'],
      ['बैंक स्टेटमेंट', 'अगर ऋणदाता सैलरी जमा की जाँच करे, तो उस खाते का स्टेटमेंट दें जिसमें आपकी सैलरी आती है।'],
      ['अन्य दस्तावेज़', 'पूछें कि PAN, फ़ॉर्म 16 या नौकरी का अलग प्रमाण चाहिए या नहीं।'],
    ],
    sources: 'ऋणदाता की दस्तावेज़ सूची देखें',
    lenderLinks: 'हर ऋणदाता की सूची अलग हो सकती है। यहाँ दो ऋणदाताओं की आधिकारिक सूचियाँ हैं।',
  },
};

export const emiComparisons = {
  en: {
    heading: '₹1 lakh personal loan EMI by tenure',
    intro: `This example uses ${emiExample.rate}% annual interest. Select a term to load it into the calculator.`,
    columns: ['Loan term', 'Monthly EMI', 'Total interest'],
    term: (months: number) => `${months} months`,
    useTerm: (months: number) => `Calculate a ₹1 lakh loan at ${emiExample.rate}% over ${months} months`,
    note: 'Figures are rounded and exclude fees and taxes. The rate is illustrative.',
    video: 'Watch the 25-second Hindi example',
    smallerLoan: {
      heading: '₹30,000 personal loan monthly payment',
      summary: (rate: number, months: number, monthly: string, interest: string) =>
        `At ${rate}% annual interest over ${months} months, the estimated EMI is ${monthly} per month. The estimated total interest is ${interest}.`,
      action: 'Load the ₹30,000 example',
    },
  },
  hi: {
    heading: '₹1 लाख के लोन की मासिक किस्त',
    intro: `इस उदाहरण में सालाना ब्याज ${emiExample.rate}% है। कैलकुलेटर में उदाहरण भरने के लिए अवधि चुनें।`,
    columns: ['अवधि', 'मासिक किस्त', 'कुल ब्याज'],
    term: (months: number) => `${months} महीने`,
    useTerm: (months: number) => `₹1 लाख, ${emiExample.rate}% सालाना ब्याज, ${months} महीनों का हिसाब लगाएँ`,
    note: 'रकम नज़दीकी रुपये में दिखाई गई है। इसमें शुल्क और टैक्स शामिल नहीं हैं। ब्याज दर सिर्फ़ उदाहरण है।',
    video: '25 सेकंड में समझें कि अवधि से किस्त कैसे बदलती है',
    smallerLoan: {
      heading: '₹30,000 के पर्सनल लोन की मासिक किस्त',
      summary: (rate: number, months: number, monthly: string, interest: string) =>
        `${rate}% सालाना ब्याज और ${months} महीने की अवधि पर अनुमानित मासिक किस्त ${monthly} है। अनुमानित कुल ब्याज ${interest} है।`,
      action: '₹30,000 का उदाहरण चुनें',
    },
  },
} satisfies Record<Lang, {
  heading: string; intro: string; columns: [string, string, string]; term: (months: number) => string;
  useTerm: (months: number) => string; note: string; video: string;
  smallerLoan: {
    heading: string;
    summary: (rate: number, months: number, monthly: string, interest: string) => string;
    action: string;
  };
}>;

export const loanFeeExamples = {
  en: {
    heading: 'How a processing fee changes what you receive',
    intro: 'Suppose a lender approves ₹1 lakh and deducts a 2% processing fee upfront. Here is what reaches your account, before any taxes or other charges.',
    labels: ['Approved loan', 'Processing fee deducted', 'Amount you receive'],
    takeaway: 'In this example, the repayment schedule is based on ₹1 lakh and you receive ₹98,000. Check the net amount and the APR alongside the EMI when comparing offers.',
    checklistHeading: 'What to check in a Key Facts Statement',
    checklist: [
      'Amount you’ll receive after deductions',
      'APR and the itemised fees and charges',
      'EMI, repayment schedule and total amount payable',
      'Charges for late payments and early repayment, where applicable',
    ],
    source: 'RBI guidance on Key Facts Statements',
  },
  hi: {
    heading: 'प्रोसेसिंग फ़ीस कटने पर खाते में कितना आएगा?',
    intro: 'मान लें कि ₹1 लाख का लोन मंज़ूर हुआ और ऋणदाता ने पहले ही 2% प्रोसेसिंग फ़ीस काट ली। टैक्स और दूसरे शुल्क लगाने से पहले हिसाब ऐसा होगा।',
    labels: ['मंज़ूर लोन', 'कटी हुई प्रोसेसिंग फ़ीस', 'खाते में आने वाली रकम'],
    takeaway: 'इस उदाहरण में किस्तों का हिसाब ₹1 लाख पर है और खाते में ₹98,000 आते हैं। ऑफर की तुलना करते समय किस्त के साथ खाते में आने वाली रकम और APR भी देखें।',
    checklistHeading: 'Key Facts Statement में क्या देखें?',
    checklist: [
      'कटौती के बाद खाते में आने वाली रकम',
      'APR और हर शुल्क का अलग हिसाब',
      'मासिक किस्त, भुगतान का शेड्यूल और कुल भुगतान',
      'देर से किस्त देने या समय से पहले लोन चुकाने के शुल्क, अगर लागू हों',
    ],
    source: 'Key Facts Statement पर RBI की जानकारी',
  },
} satisfies Record<Lang, {
  heading: string; intro: string; labels: [string, string, string]; takeaway: string;
  checklistHeading: string; checklist: string[]; source: string;
}>;

export const loanFactsUrl = 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=';
