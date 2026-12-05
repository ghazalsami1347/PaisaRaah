import type { Lang, LegalPage } from '../config/site';

type Policy = { summary: string; sections: [heading: string, text: string][] };

export const policies: Record<Lang, Record<LegalPage, Policy>> = {
  en: {
    privacy: {
      summary: 'How PaisaRaah collects and uses information from personal loan enquiries, and how to withdraw consent, correct details or request deletion.',
      sections: [
        ['What we collect', 'When you submit an enquiry, we collect your name, Indian mobile number and any email address you choose to give us. We record your contact consent, when you gave it and the version of the consent notice. We may also collect your selected language, the page where you enquired and campaign tags attached to the link you opened.'],
        ['Why we collect it', 'We use your details to respond to your enquiry, discuss available loan options and keep a record of your consent. We may call the number you provide or use your optional email. An enquiry does not give permission for unrelated promotions.'],
        ['What stays in your browser', 'Details you type into an unfinished enquiry stay in the open page until you submit. The site saves your language preference in your browser. The EMI calculator works on the page and its inputs do not become part of an enquiry.'],
        ['Who may handle your details', 'Access is limited to the people and service providers authorised to handle enquiries on PaisaRaah’s behalf. If a lender needs information to take your request further, you should know who will receive it and why. Any sharing is subject to the notice, permissions and legal requirements that apply.'],
        ['How long we keep enquiry records', 'We keep enquiry details for the time needed to handle your request and meet applicable recordkeeping obligations. The operator publishes the configured retention period when it opens live enquiries.'],
        ['Withdraw consent or ask about your data', 'Email us using the contact below to withdraw consent, request access, correct a detail, request deletion or raise a privacy concern. Tell us how to identify the enquiry using the mobile number or email you originally provided. We may need to confirm the request is yours. Please leave out identity documents, passwords and OTPs. We may keep limited records where the law requires it.'],
        ['Optional usage measurement', 'If optional analytics is available, you can choose whether to allow it in the footer. We use it to understand interactions such as buttons clicked and FAQs opened. The site excludes enquiry fields from these events. Your analytics choice is separate from consent to a callback.'],
      ],
    },
    terms: {
      summary: 'The terms for using PaisaRaah to enquire about personal loans and estimate repayments. Understand what an enquiry means and what lenders decide.',
      sections: [
        ['Using PaisaRaah', 'PaisaRaah lets you request a conversation about available personal loan options. It also offers an EMI calculator for planning. You can browse the site and use the calculator without submitting an enquiry.'],
        ['Sending an enquiry', 'Use accurate contact details that belong to you and give consent only if you want to hear from us. There is no charge for sending an enquiry and no obligation to borrow. You can decline any offer and withdraw contact consent through the Privacy Policy.'],
        ['Lender decisions and agreements', 'The lender decides whether to accept an application and sets its own rates, fees, eligibility criteria and repayment terms. Sending an enquiry does not create a loan agreement or guarantee approval, disbursement or a particular rate. Review the lender’s written disclosures and agreement before accepting.'],
        ['Information and estimates', 'Website content gives general information about personal loans. The calculator estimates monthly instalments and total repayment using the numbers you enter. Its assumptions may differ from a lender’s schedule or actual cost.'],
        ['Keeping your information safe', 'Use the enquiry form for contact details and consent. Keep Aadhaar, PAN, bank details, income documents, passwords and OTPs out of the enquiry or email. If you decide to apply later, confirm the lender’s verified channel for sending documents.'],
        ['Questions and complaints', 'Use our contact email for questions about PaisaRaah or to report a problem with an enquiry. Contact the lender through its disclosed channel for issues with an application, loan agreement, payment or account. Applicable consumer rights continue to apply.'],
      ],
    },
    disclosures: {
      summary: 'Understand personal loan eligibility, lender decisions, interest, APR, fees and how PaisaRaah calculates an indicative EMI.',
      sections: [
        ['What an enquiry means', 'PaisaRaah collects a request to discuss available loan options. You can stop after the conversation or decline an offer. The lender decides whether to lend and what documents or eligibility checks it needs. The enquiry form only asks for contact details and consent.'],
        ['Rates, fees and APR', 'The annual interest rate is one part of the cost of a loan. The annual percentage rate, or APR, reflects the annualised cost of credit including interest and applicable charges. Ask about the processing fee, taxes, when charges are deducted and how much you will actually receive. Compare like-for-like loan amounts and terms.'],
        ['What to check before accepting', 'Ask the lender for its written terms and, where applicable, its Key Facts Statement. Review the APR, repayment schedule, total payable, late-payment charges and early repayment conditions. Check whether any quoted rate can change during the term.'],
        ['How the EMI estimate works', 'The calculator assumes a fixed annual rate, equal monthly instalments and interest on the remaining balance. It excludes fees, taxes and charges such as late payment or prepayment. A lender’s schedule can differ because of its rate, fees, payment dates and rounding.'],
      ],
    },
    contact: {
      summary: 'Contact PaisaRaah about a loan enquiry, report a problem, withdraw contact consent or ask to access, correct or delete enquiry information.',
      sections: [
        ['Loan enquiries and callbacks', 'Use the email above if you have a question about an enquiry or no longer want a callback. Include enough detail for us to find your request. Please leave out identity documents, banking information and OTPs.'],
        ['Privacy requests', 'Use the same email to withdraw consent, request access, correct a detail or request deletion. Our Privacy Policy explains what we collect and how we handle requests.'],
        ['Questions about a loan account', 'If a lender has already taken your application or opened a loan account, use that lender’s published contact or complaints channel for questions about the application, repayment or charges.'],
      ],
    },
  },
  hi: {
    privacy: {
      summary: 'जानें कि PaisaRaah पर्सनल लोन की पूछताछ में क्या जानकारी लेता है, उसका उपयोग कैसे करता है और सहमति वापस लेने या जानकारी हटाने का अनुरोध कैसे करें।',
      sections: [
        ['हम कौन-सी जानकारी लेते हैं', 'पूछताछ भेजने पर हम आपका नाम, भारतीय मोबाइल नंबर और आपके दिए होने पर ईमेल पता लेते हैं। हम आपकी संपर्क सहमति, उसका समय और सहमति के नोटिस का संस्करण दर्ज करते हैं। चुनी हुई भाषा, पूछताछ का पेज और लिंक में जुड़े अभियान के टैग भी दर्ज हो सकते हैं।'],
        ['जानकारी क्यों लेते हैं', 'हम आपकी पूछताछ का जवाब देने, उपलब्ध लोन विकल्पों पर बात करने और सहमति का रिकॉर्ड रखने के लिए जानकारी लेते हैं। हम आपके नंबर पर फ़ोन कर सकते हैं या आपके दिए ईमेल का उपयोग कर सकते हैं। इस पूछताछ की सहमति अलग प्रचार के लिए इस्तेमाल नहीं होती।'],
        ['ब्राउज़र में क्या रहता है', 'अधूरी पूछताछ में भरी जानकारी फ़ॉर्म भेजने तक खुले पेज में रहती है। साइट आपकी चुनी हुई भाषा ब्राउज़र में सहेजती है। ईएमआई कैलकुलेटर इसी पेज पर चलता है और उसमें भरी रकम या दर आपकी पूछताछ के साथ नहीं भेजी जाती।'],
        ['जानकारी किसे मिल सकती है', 'जानकारी केवल PaisaRaah की ओर से पूछताछ संभालने वाले अधिकृत कर्मचारियों और सेवा प्रदाताओं तक सीमित रहती है। अगर आगे बढ़ने के लिए किसी ऋणदाता को कुछ जानकारी चाहिए, तो आपको पता होना चाहिए कि किसे और क्यों दी जाएगी। जानकारी साझा करने पर लागू नोटिस, अनुमतियों और नियमों का पालन होगा।'],
        ['जानकारी कितने समय तक रहती है', 'हम जानकारी उतने समय तक रखते हैं जितना आपकी पूछताछ संभालने और लागू रिकॉर्ड संबंधी ज़िम्मेदारियाँ पूरी करने के लिए ज़रूरी है। पूछताछ शुरू होने से पहले सेवा संचालक जानकारी रखने की तय अवधि प्रकाशित करता है।'],
        ['सहमति वापस लें या जानकारी का अनुरोध करें', 'सहमति वापस लेने, जानकारी देखने, सुधारने या हटाने, या गोपनीयता की शिकायत के लिए नीचे दिए ईमेल पर लिखें। पूछताछ पहचानने के लिए वही मोबाइल नंबर या ईमेल बताएं जो आपने पहले दिया था। हमें आपका अनुरोध सत्यापित करना पड़ सकता है। पहचान पत्र, पासवर्ड और OTP न भेजें। कानून की ज़रूरत होने पर कुछ रिकॉर्ड रखे जा सकते हैं।'],
        ['वेबसाइट के इस्तेमाल का वैकल्पिक मापन', 'अगर वैकल्पिक एनालिटिक्स उपलब्ध है, तो आप पेज के नीचे इसकी अनुमति दे सकते हैं। इससे बटन और आम सवालों के इस्तेमाल जैसी गतिविधियाँ समझने में मदद मिलती है। फ़ॉर्म में भरी जानकारी इन इवेंट में शामिल नहीं होती। इसके लिए अनुमति और कॉलबैक की सहमति अलग हैं।'],
      ],
    },
    terms: {
      summary: 'लोन की पूछताछ और ईएमआई कैलकुलेटर इस्तेमाल करने की शर्तें पढ़ें। जानें कि PaisaRaah क्या करता है और कौन-से फ़ैसले ऋणदाता लेता है।',
      sections: [
        ['PaisaRaah का इस्तेमाल', 'PaisaRaah पर आप उपलब्ध पर्सनल लोन विकल्पों के बारे में बात करने के लिए पूछताछ भेज सकते हैं। खर्च का अनुमान लगाने के लिए ईएमआई कैलकुलेटर भी है। साइट देखने या कैलकुलेटर इस्तेमाल करने के लिए पूछताछ भेजना ज़रूरी नहीं है।'],
        ['पूछताछ कैसे भेजें', 'अपने सही संपर्क विवरण दें और तभी सहमति दें जब आप हमसे बात करना चाहते हों। पूछताछ मुफ़्त है। आप किसी भी ऑफर को मना कर सकते हैं और गोपनीयता नीति में बताए तरीके से सहमति वापस ले सकते हैं।'],
        ['ऋणदाता का फ़ैसला', 'ऋणदाता आवेदन, पात्रता, दर, शुल्क और चुकाने की शर्तें तय करता है। पूछताछ से लोन का करार नहीं बनता, मंज़ूरी या भुगतान तय नहीं होता और कोई खास दर पक्की नहीं होती। लोन लेना तय करें तो ऋणदाता की लिखित शर्तें और जानकारी पहले पढ़ें।'],
        ['जानकारी और अनुमान', 'साइट पर पर्सनल लोन की सामान्य जानकारी है। कैलकुलेटर आपके दर्ज आंकड़ों से मासिक किस्त और कुल भुगतान का अनुमान देता है। ऋणदाता की असली किस्तें और कुल खर्च अलग हो सकते हैं।'],
        ['अपनी जानकारी सुरक्षित रखें', 'पूछताछ फ़ॉर्म में संपर्क विवरण और सहमति ही दें। आधार, पैन, बैंक विवरण, आय के कागज़, पासवर्ड या OTP फ़ॉर्म या ईमेल में न भेजें। बाद में आवेदन करना हो, तो दस्तावेज़ भेजने के लिए ऋणदाता का अधिकृत माध्यम जाँचें।'],
        ['सवाल और शिकायत', 'PaisaRaah या पूछताछ के बारे में मदद के लिए हमें ईमेल करें। आवेदन, लोन करार, भुगतान या खाते से जुड़ी दिक्कत के लिए ऋणदाता के प्रकाशित शिकायत माध्यम का इस्तेमाल करें। लागू उपभोक्ता अधिकार बने रहते हैं।'],
      ],
    },
    disclosures: {
      summary: 'जानें कि पर्सनल लोन की पात्रता, ब्याज, APR और शुल्क कैसे समझें और ईएमआई का अनुमान किस आधार पर लगाया जाता है।',
      sections: [
        ['पूछताछ का मतलब', 'PaisaRaah लोन विकल्पों पर बात करने का अनुरोध लेता है। आप बातचीत के बाद रुक सकते हैं या ऑफर को मना कर सकते हैं। ऋणदाता दस्तावेज़, पात्रता जाँच और मंज़ूरी पर फ़ैसला करता है। फ़ॉर्म में केवल संपर्क जानकारी और सहमति ली जाती है।'],
        ['ब्याज, शुल्क और APR', 'सालाना ब्याज दर लोन की लागत का एक हिस्सा है। APR सालाना आधार पर ब्याज और लागू शुल्क समेत लोन की लागत दिखाता है। प्रोसेसिंग फ़ीस, टैक्स, शुल्क कब कटेंगे और खाते में कितनी रकम आएगी, यह पूछें। समान राशि और अवधि वाले ऑफर की तुलना करें।'],
        ['स्वीकार करने से पहले देखें', 'ऋणदाता से लिखित शर्तें और लागू होने पर Key Facts Statement माँगें। APR, किस्तों का शेड्यूल, कुल भुगतान, देर से भुगतान का शुल्क और समय से पहले चुकाने की शर्तें देखें। पूछें कि अवधि के दौरान दर बदल सकती है या नहीं।'],
        ['ईएमआई का अनुमान कैसे बनता है', 'कैलकुलेटर स्थिर सालाना दर, बराबर मासिक किस्त और बची हुई लोन राशि पर ब्याज मानकर चलता है। इसमें शुल्क, टैक्स, देर से भुगतान या समय से पहले चुकाने का शुल्क शामिल नहीं है। ऋणदाता की दर, शुल्क, तारीखों और राउंडिंग की वजह से वास्तविक किस्त अलग हो सकती है।'],
      ],
    },
    contact: {
      summary: 'लोन की पूछताछ, कॉलबैक रोकने, शिकायत या अपनी जानकारी देखने, सुधारने और हटाने के लिए PaisaRaah से संपर्क करें।',
      sections: [
        ['पूछताछ और कॉलबैक', 'पूछताछ से जुड़ा सवाल हो या आप कॉलबैक नहीं चाहते हों, तो ऊपर दिए ईमेल पर लिखें। अनुरोध पहचानने के लिए ज़रूरी विवरण दें। पहचान पत्र, बैंक की जानकारी या OTP न भेजें।'],
        ['जानकारी के बारे में अनुरोध', 'सहमति वापस लेने या जानकारी देखने, सुधारने या हटाने के लिए भी इसी ईमेल पर लिखें। गोपनीयता नीति में बताया गया है कि हम क्या जानकारी लेते हैं और अनुरोध कैसे संभालते हैं।'],
        ['लोन खाते के बारे में सवाल', 'अगर ऋणदाता ने आपका आवेदन लिया है या लोन खाता खोला है, तो आवेदन, किस्त या शुल्क के बारे में उसी के प्रकाशित संपर्क या शिकायत माध्यम का इस्तेमाल करें।'],
      ],
    },
  },
};
