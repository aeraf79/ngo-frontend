import React, { useState, useEffect, useRef } from "react";
import "./chatbot.css";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can we help you today? 👋" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const date = new Date().toLocaleDateString();
  const time = new Date().toLocaleTimeString();

  const prompts = [
  // Greetings
  ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
  ["how are you", "how is life", "what's up"],
  ["what are you doing"],
  ["who are you", "are you bot", "are you human"],
  
  // General Project Info
  ["food donate", "project", "what is this", "about project"],
  ["date"],
  ["time"],
  
  // Food Donations
  ["what can i donate", "donate", "donation types"],
  ["can i donate cooked food", "cooked food", "prepared food"],
  ["raw food", "uncooked food", "ingredients"],
  ["how can i package my cooked food", "package food", "food packaging"],
  ["what are the guidelines for donating", "guidelines", "donation rules"],
  ["how my donation is used", "donation used", "where does my donation go"],
  ["food expiry", "expired food", "how fresh should food be"],
  ["bulk food donation", "large quantity", "restaurant donation"],
  
  // Clothes Donations
  ["donate clothes", "clothing donation", "can i donate clothes"],
  ["what clothes can i donate", "types of clothes", "clothing types"],
  ["old clothes", "used clothes", "worn clothes"],
  ["winter clothes", "blankets", "warm clothing"],
  ["shoes", "footwear", "donate shoes"],
  ["children clothes", "kids clothing", "baby clothes"],
  ["how to pack clothes", "packaging clothes", "clothes packaging"],
  
  // Money Donations
  ["donate money", "cash donation", "financial donation"],
  ["online payment", "payment methods", "how to pay"],
  ["tax benefits", "donation receipt", "tax deduction"],
  ["monthly donation", "recurring donation", "regular giving"],
  ["minimum amount", "how much to donate", "donation amount"],
  
  // Essential Items
  ["donate essentials", "basic necessities", "essential items"],
  ["books", "donate books", "educational materials"],
  ["medicines", "medical supplies", "healthcare items"],
  ["blankets", "bedding", "sleeping materials"],
  ["stationery", "school supplies", "notebooks"],
  ["toys", "donate toys", "children toys"],
  ["hygiene products", "toiletries", "personal care items"],
  ["kitchen utensils", "cookware", "utensils"],
  
  // Pickup & Logistics
  ["pickup", "collection", "home pickup"],
  ["delivery", "drop off", "donation center"],
  ["schedule pickup", "when will you collect"],
  ["delivery time", "pickup time", "collection schedule"],
  
  // NGO & Impact
  ["which ngo", "ngo list", "organizations"],
  ["track donation", "donation status", "where is my donation"],
  ["impact", "how does it help", "beneficiaries"],
  ["success stories", "testimonials", "results"],
  ["volunteer", "how can i help", "join team"],
  
  // Quality & Safety
  ["donation quality", "what condition", "quality standards"],
  ["hygiene", "cleanliness", "safety standards"],
  ["verification", "how do you verify", "quality check"],
  
  // Miscellaneous
  ["tell joke"],
  ["thank you", "thanks", "appreciate"],
  ["ok", "okay", "alright"],
  ["bye", "goodbye", "see you"]
];

const replies = [
  // Greetings
  ["Hello! Welcome to our donation platform!", "Hi there! How can I assist you today?", "Hey! Ready to make a difference? 🌟"],
  ["I'm doing great! Thanks for asking!", "All good! How about you? Ready to help others?", "Wonderful! Excited to help you donate today! 💚"],
  ["I'm here helping people donate to those in need!", "Assisting donors like you to make an impact!"],
  ["I am your NGO assistant bot, here to help with donations!", "I'm your friendly donation guide! Here to make giving easy! 💝"],
  
  // General Project Info
  ["This project connects donors with NGOs to distribute food, clothes, money, and essentials to those in need. Together we fight poverty and hunger! 🤝", "We bridge the gap between those who have and those who need. Join us in making a difference! 💚"],
  [`Today's date is ${new Date().toLocaleDateString()} 📅`],
  [`Current time is ${new Date().toLocaleTimeString()} ⏰`],
  
  // Food Donations
  ["You can donate: 🍽️ Cooked food, raw ingredients, packaged foods, fruits, vegetables, grains, and canned goods. Every meal matters!", "We accept all types of food - fresh, cooked, packaged, or raw. Help us feed the hungry! 🥘"],
  ["Yes! Cooked food is welcome as long as it's prepared hygienically, properly stored, and consumed within 24 hours. 👨‍🍳✨", "Absolutely! Ensure it's freshly cooked, stored properly, and clearly labeled with preparation date. 🍲"],
  ["Yes! We accept rice, flour, pulses, lentils, oil, spices, and other raw ingredients. They help families cook meals! 🌾🥫", "Raw food donations are valuable! Donate unopened packages of grains, oil, spices, and dry goods. 📦"],
  ["Use airtight, food-grade containers. Label with date, contents, and storage instructions. Keep refrigerated if needed! 📦❄️", "Pack in clean containers, seal properly, mention preparation time and ingredients. Safety first! ✅"],
  ["Food should be fresh and hygienic\nLabel with date and contents\nUse proper packaging\nNo expired items\nMaintain temperature if needed", "Follow these rules: fresh food only, proper labeling, clean packaging, safe storage, and timely delivery! 🎯"],
  ["Your donation feeds families, supports community kitchens, helps elderly care centers, and reduces food waste. You're making a real impact! 💚🍽️", "We distribute to homeless shelters, orphanages, old age homes, and struggling families. Your generosity saves lives! 🙏"],
  ["Food should be within expiry date for packaged items. Cooked food should be fresh (within 24 hours). Fresh produce should be in good condition! 📅✨", "We don't accept expired items. Cooked meals should be same-day. Packaged foods should have at least 1 month until expiry! ⏳"],
  ["We welcome bulk donations from restaurants, hotels, events, and caterers! We provide certificates and arrange immediate pickup! 🏨🍴", "Large donations are amazing! We'll coordinate with you for quick collection and distribution. Thank you for your generosity! 🙌"],
  
  // Clothes Donations
  ["Yes! We accept clothes of all types - men's, women's, children's clothing, shoes, and accessories! 👕👗👞", "Clothing donations are highly needed! Donate gently used or new clothes to help families in need! 💙"],
  ["We accept: Shirts, pants, jeans, t-shirts, dresses, sarees, kurtas, sweaters, jackets, traditional wear, and ethnic clothing!", "All clothing types welcome: casual wear, formal wear, ethnic wear, winter wear, sportswear, and accessories! 👚👖"],
  ["Gently used clothes in good condition are perfect! Clean, washed, and free from major damage. Your old clothes can be someone's new treasure! 👕✨", "We accept used clothes that are clean, functional, and in decent condition. Dignity matters! 🧺"],
  ["Winter items are in high demand! Sweaters, jackets, blankets, shawls, and warm clothing help people survive cold winters! 🧥❄️", "Blankets and warm clothes save lives in winter! Donate jackets, sweaters, quilts, and thermal wear! 🌡️"],
  ["Shoes in good condition are welcome! Slippers, sandals, formal shoes, sports shoes - all help those walking barefoot! 👟👡", "Footwear donations are precious! Clean, wearable shoes give dignity and protection. Every pair counts! 👞✨"],
  ["Children's clothes are always needed! Baby clothes, kids wear, school uniforms - help young ones stay warm and confident! 👶👧👦", "Kids clothing, infant wear, school uniforms, and accessories are highly appreciated! Children grow fast, clothes are needed! 🍼"],
  ["Wash clothes before donating, fold neatly, pack in bags or boxes, separate by category (men/women/kids). Label if possible! 📦🧺", "Clean, dry, and fold clothes. Use sturdy bags. Separate winter/summer wear. Your organized donation helps us distribute faster! ✅"],
  
  // Money Donations
  ["Yes! Financial donations help us buy essentials, maintain operations, and reach more beneficiaries. Every rupee counts! 💰💚", "Monetary donations are powerful! They let us purchase exactly what's needed most. Donate securely through our platform! 💳"],
  ["We accept online payments via UPI, credit/debit cards, net banking, and digital wallets. 100% secure transactions! 💳🔒", "Easy payment methods: Razorpay, Google Pay, PhonePe, Paytm, bank transfers. Choose what's convenient! 📱"],
  ["Yes! All donations are eligible for 80G tax benefits. You'll receive official receipts for tax deduction! 📄✅", "Get tax exemption under Section 80G! We provide instant digital receipts for your records. Save taxes while saving lives! 💼"],
  ["Set up monthly auto-donations! Become a recurring donor and create sustained impact. Cancel anytime! 📅💝", "Monthly giving is powerful! Even ₹100/month feeds a family regularly. Join our circle of regular supporters! 🔄"],
  ["No minimum amount! Donate ₹10 or ₹10,000 - every contribution matters. Even small amounts create big impacts! 💰✨", "Start with any amount you're comfortable with. ₹50 buys a meal, ₹500 feeds a family. Your heart matters more than the amount! 💝"],
  
  // Essential Items
  ["Yes! Donate books, medicines, blankets, stationery, toiletries, utensils, toys, and more. Basic necessities matter! 📚🏥🎒", "Essential items like hygiene products, educational materials, medical supplies, and household items are always needed! 🎁"],
  ["Books and educational materials empower children! Donate textbooks, storybooks, notebooks, and study materials! 📚✏️", "Reading changes lives! Donate books for all ages, educational materials, and learning resources. Knowledge is power! 📖"],
  ["We accept unexpired medicines, first-aid supplies, medical equipment, and healthcare items. Help us heal! 💊🏥", "Medical supplies save lives! Donate unused medicines (within expiry), bandages, thermometers, and basic medical kits! ⚕️"],
  ["Blankets, quilts, bedsheets, and sleeping mats help homeless people and families. Warmth is a basic right! 🛏️❄️", "Bedding items are crucial! Donate clean blankets, mattresses, pillows, and bed linens. Everyone deserves comfortable sleep! 😴"],
  ["School supplies help children learn! Donate notebooks, pens, pencils, erasers, bags, and other stationery! ✏️📓", "Educational supplies matter! Pens, papers, art supplies, school bags, and geometry boxes help kids succeed! 🎒"],
  ["Toys bring joy to underprivileged children! Donate clean, safe toys, games, and sports equipment! 🧸⚽", "Children's toys, board games, stuffed animals, and learning toys spread happiness! Clean, functional toys only! 🎮"],
  ["Hygiene products are essential! Donate soaps, shampoos, toothpaste, sanitary pads, diapers, and toiletries! 🧼🪒", "Personal care items maintain dignity! Toothbrushes, soap, hand sanitizer, tissues, and feminine hygiene products needed! 🧴"],
  ["Kitchen items help families! Donate plates, glasses, pots, pans, spoons, and utensils. Help them cook and eat! 🍴🥘", "Household utensils make a difference! Cookware, dinnerware, containers, and kitchen tools help families function! 🔪"],
  
  // Pickup & Logistics
  ["Yes! We provide FREE home pickup for all donations! Schedule through our app or website! 🚚🏠", "Convenient doorstep pickup available! Select your time slot, and we'll collect from your home. Zero hassle! 📦"],
  ["You can drop off at our collection centers OR use our partner NGO locations. Check our website for addresses! 📍🏢", "Multiple drop-off points available across the city! Or schedule a home pickup - whatever works for you! 🚗"],
  ["Schedule pickup through our platform! Select date and time, and our team will arrive as confirmed! 📅✅", "Easy scheduling! Choose your preferred time slot (9 AM - 6 PM), and we'll be there on time! ⏰"],
  ["Pickup slots: Morning (9-12), Afternoon (12-3), Evening (3-6). Same-day pickup available for urgent donations! 🕐🕑🕒", "Flexible timing! We operate 7 days a week. Emergency pickups can be arranged for perishable items! 📞"],
  
  // NGO & Impact
  ["We partner with verified NGOs across the city! View complete NGO list on our platform with ratings and reviews! 🏛️⭐", "Multiple trusted NGOs registered! Choose your preferred organization or let us match you with the best fit! 🤝"],
  ["Track your donation in real-time! Get updates: Picked Up → In Transit → Delivered → Beneficiaries Helped! 📊📱", "Full transparency! Login to see status updates, delivery photos, and impact reports. Your donation journey tracked! 🔍"],
  ["Your donations have helped feed 10,000+ families, clothed 5,000+ children, and supported 500+ elderly! Together we're changing lives! 💪💚", "Real impact: 50,000+ meals served, 20,000+ clothing items distributed, ₹50 lakhs raised. You're part of this success! 🎯"],
  ["Read inspiring stories on our website! See how donations transformed lives. Your contribution makes these stories possible! 📖💝", "Real testimonials from beneficiaries! Photos, videos, and thank-you messages show your impact. Check our impact section! 🌟"],
  ["Join us as a volunteer! Help with collections, distributions, or admin work. Fill out the volunteer form on our website! 🙋‍♀️🙋‍♂️", "We need passionate volunteers! Contribute your time and skills. Visit the 'Volunteer' section to get started! 💪"],
  
  // Quality & Safety
  ["All donations must be clean, functional, and in good condition. Dignity and respect for beneficiaries matter! ✨🎯", "Quality standards: usable items, clean condition, no major damage, safe for use. We verify before distribution! ✅"],
  ["Hygiene is critical! Food should be prepared in clean kitchens, clothes should be washed, items should be sanitized! 🧼🧽", "Safety first! We follow strict hygiene protocols. All items are inspected and sanitized before distribution! 🛡️"],
  ["Our team verifies all donations! Quality checks, hygiene inspection, and beneficiary matching ensure proper utilization! ✔️👁️", "Rigorous verification process! We inspect, sort, sanitize, and distribute with care. Your trust matters to us! 🔍"],
  
  // Miscellaneous
  ["Why did the donation cross the road? To help someone on the other side! 😂🤝", "What do you call a generous vegetable? A *donate-o*! 😄🍅", "Knock knock! Who's there? Donation. Donation who? Donation time to help others is NOW! 😆💚"],
  ["You're welcome! Thank YOU for your generosity! Together we're making the world better! 🙏💝", "My pleasure! Your kindness is appreciated! Keep spreading love and hope! 🌟"],
  ["Great! Anything else I can help with? Feel free to ask! 😊✨", "Perfect! Let me know if you need more information! 💚"],
  ["Goodbye! Thank you for your support! Have a wonderful day! Keep making a difference! 👋💫", "See you soon! May your kindness return to you multiplied! Take care! 🌈"]
];

const alternative = [
  "I'm still learning! Could you rephrase that? 🤔",
  "Sorry, I didn't quite get that. Can you try asking differently? 😊",
  "Hmm, I'm not sure about that. Try asking about donations, NGOs, pickup, or impact! 💡",
  "I might not understand yet! Ask me about food, clothes, money, or essential donations! 📦",
  "Let me help you better! Try questions like 'What can I donate?' or 'How to schedule pickup?' 🤖"
];

// Alternative responses for better conversation flow
const randomAlternative = () => {
  return alternative[Math.floor(Math.random() * alternative.length)];
};

  const getReply = (userText) => {
    const cleaned = userText.toLowerCase().trim();

    for (let i = 0; i < prompts.length; i++) {
      for (let keyword of prompts[i]) {
        if (cleaned.includes(keyword)) {
          let replyList = replies[i];
          return replyList[Math.floor(Math.random() * replyList.length)];
        }
      }
    }

    return alternative[Math.floor(Math.random() * alternative.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    let userMsg = input;
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    let reply = getReply(userMsg);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      speak(reply);
    }, 800);
  };

  const speak = (text) => {
    const config = new SpeechSynthesisUtterance(text);
    config.lang = "en-US";
    config.rate = 1;
    window.speechSynthesis.speak(config);
  };

  const quickReplies = ["What can I donate?", "Guidelines", "How to package food"];

  const handleQuickReply = (text) => {
    setInput(text);
  };

  return (
    <div className="chatbot-widget">
      <div className="chatbot-button" onClick={() => setOpen(!open)}>
        💬
      </div>

      <div className={`chatbot-box ${open ? "show" : ""}`}>
        <div className="chatbot-header">
          <h4>
            <span>🤝</span>
            NGO Support Chat
          </h4>
          <button onClick={() => setOpen(false)}>✖</button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={msg.sender === "bot" ? "bot-msg" : "user-msg"}
            >
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          )}
          <div ref={messageEndRef}></div>
        </div>

        {messages.length <= 2 && (
          <div className="quick-replies">
            {quickReplies.map((reply, idx) => (
              <button
                key={idx}
                className="quick-reply-btn"
                onClick={() => handleQuickReply(reply)}
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        <div className="chatbot-input">
          <input
            type="text"
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}