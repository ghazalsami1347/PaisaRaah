import type { GuidePage, Lang } from '../config/site';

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
      summary: 'See what you need to send a personal loan enquiry, what happens on a callback and what to ask before you decide to apply.',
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
      summary: 'Estimate your monthly EMI, interest and total repayment. Compare a ₹1 lakh personal loan over 12, 24 and 36 months, or enter your own figures.',
      sections: [
        ['How to enter an example', 'Enter the amount you want to model in rupees, the annual interest rate as a percentage and the term in months. For a two-year loan, enter 24 months. Adjust one input at a time to see how it changes both the instalment and the total repayment.'],
        ['How the calculator works', 'EMI means equated monthly instalment. For a reducing-balance loan with a fixed monthly interest rate, interest is based on what you still owe. Each payment covers that month’s interest and reduces part of the balance. At zero interest, the monthly instalment is the loan amount divided by the number of months.'],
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
  },
  hi: {
    'personal-loan-enquiry': {
      heading: 'भारत में पर्सनल लोन के बारे में कैसे पूछें?',
      title: 'भारत में पर्सनल लोन की पूछताछ',
      label: 'पर्सनल लोन की पूछताछ',
      summary: 'जानें कि पर्सनल लोन की पूछताछ में क्या देना है, कॉलबैक पर क्या होगा और आवेदन करने से पहले कौन-से सवाल पूछें।',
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
      summary: '₹1 लाख के पर्सनल लोन की 12, 24 और 36 महीनों की किस्तें देखें। अपनी रकम, ब्याज और अवधि डालकर कुल ब्याज और भुगतान का अनुमान लगाएँ।',
      sections: [
        ['अपना उदाहरण कैसे डालें?', 'रुपये में लोन की रकम, प्रतिशत में सालाना ब्याज और महीनों में अवधि भरें। दो साल के लिए 24 महीने डालें। एक बार में एक आंकड़ा बदलकर देखें कि मासिक किस्त और कुल भुगतान पर क्या असर पड़ता है।'],
        ['कैलकुलेटर कैसे हिसाब लगाता है?', 'ईएमआई का मतलब बराबर मासिक किस्त है। स्थिर दर वाले लोन में घटती शेष राशि पर ब्याज उस रकम पर लगता है जो चुकाना बाकी है। हर किस्त से उस महीने का ब्याज और मूल रकम का एक हिस्सा चुकता होता है। ब्याज शून्य हो तो मासिक किस्त निकालने के लिए रकम को महीनों से बाँटें।'],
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
  },
};

export const emiComparisons = {
  en: {
    heading: '₹1 lakh personal loan EMI by tenure',
    intro: 'This example uses 12% annual interest. Select a term to load it into the calculator.',
    columns: ['Loan term', 'Monthly EMI', 'Total interest'],
    term: (months: number) => `${months} months`,
    useTerm: (months: number) => `Calculate a ₹1 lakh loan at 12% over ${months} months`,
    note: 'Figures are rounded and exclude fees and taxes. The rate is illustrative.',
    video: 'Watch the 25-second Hindi example',
  },
  hi: {
    heading: '₹1 लाख के लोन की मासिक किस्त',
    intro: 'इस उदाहरण में सालाना ब्याज 12% है। कैलकुलेटर में उदाहरण भरने के लिए अवधि चुनें।',
    columns: ['अवधि', 'मासिक किस्त', 'कुल ब्याज'],
    term: (months: number) => `${months} महीने`,
    useTerm: (months: number) => `₹1 लाख, 12% सालाना ब्याज, ${months} महीनों का हिसाब लगाएँ`,
    note: 'रकम नज़दीकी रुपये में दिखाई गई है। इसमें शुल्क और टैक्स शामिल नहीं हैं। ब्याज दर सिर्फ़ उदाहरण है।',
    video: '25 सेकंड में समझें कि अवधि से किस्त कैसे बदलती है',
  },
} satisfies Record<Lang, {
  heading: string; intro: string; columns: [string, string, string]; term: (months: number) => string;
  useTerm: (months: number) => string; note: string; video: string;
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
