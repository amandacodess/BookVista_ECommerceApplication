/* ============================================================
   chatbot-ui.js — BookVista Assistant, interface only.

   NO AI is wired up yet. Replies are produced locally by
   `generateReply()` so the UI is fully demoable. When a Mistral
   backend is ready, replace the body of `getBotResponse()` with a
   call to it — the rest of the UI (typing indicator, loading state,
   recommendations panel, chips) already handles async responses.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  const SUGGESTIONS = [
    'Recommend a horror novel',
    'Something with a sad ending',
    'Best romance books',
    'A classic under ₹300',
    'Surprise me',
  ];

  const CATEGORY_KEYWORDS = {
    horror: ['horror', 'scary', 'spooky', 'ghost', 'creepy', 'thriller'],
    hrt: ['sad', 'cry', 'tragic', 'heartbreak', 'emotional', 'tear'],
    indian: ['romance', 'love', 'romantic', 'indian', 'desi'],
    featured: ['classic', 'bestseller', 'best seller', 'featured', 'famous'],
  };

  let els = {};
  let busy = false;

  function scrollDown() {
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function addMessage(text, who) {
    const wrap = document.createElement('div');
    wrap.className = 'message ' + who;
    wrap.innerHTML = `
      <div class="msg-avatar">${who === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>'}</div>
      <div class="bubble">${text}</div>`;
    els.messages.appendChild(wrap);
    scrollDown();
    return wrap;
  }

  function showTyping() {
    const wrap = document.createElement('div');
    wrap.className = 'message bot js-typing';
    wrap.innerHTML =
      '<div class="msg-avatar"><i class="fas fa-robot"></i></div>' +
      '<div class="bubble typing"><span></span><span></span><span></span></div>';
    els.messages.appendChild(wrap);
    scrollDown();
    return wrap;
  }

  function detectCategory(text) {
    const t = text.toLowerCase();
    for (const [cat, words] of Object.entries(CATEGORY_KEYWORDS)) {
      if (words.some((w) => t.includes(w))) return cat;
    }
    return null;
  }

  function pickBooks(cat, n) {
    const pool = cat ? BV.data.byCategory(cat) : BV.data.books;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n || 4);
  }

  function renderRecos(books, heading) {
    if (els.recoSubtitle && heading) els.recoSubtitle.textContent = heading;
    els.recoList.innerHTML = books
      .map(
        (b) => `
        <a class="reco-item" href="${BV.pageUrl('book.html', { id: b.id })}">
          <img src="${BV.asset(b.image)}" alt="" loading="lazy">
          <span>
            <span class="reco-title">${BV.escapeHtml(b.title)}</span><br>
            <span class="reco-author">${BV.escapeHtml(b.author)}</span><br>
            <span class="reco-price">${BV.formatPrice(b.price)}</span>
          </span>
        </a>`
      )
      .join('');
  }

  /** Local, rule-based reply generator (placeholder for Mistral). */
  function generateReply(text) {
    const t = text.toLowerCase();
    const cat = detectCategory(text);

    if (/^(hi|hello|hey|yo)\b/.test(t)) {
      return { text: "Hello! 👋 I'm the BookVista Assistant. Tell me a mood, genre, or author and I'll suggest something to read.", books: pickBooks(null, 4), heading: 'Popular right now' };
    }

    const priceMatch = t.match(/(?:under|below|less than)\s*₹?\s*(\d+)/);
    if (priceMatch) {
      const max = parseInt(priceMatch[1], 10);
      const affordable = BV.data.books.filter((b) => b.price <= max).sort(() => Math.random() - 0.5).slice(0, 4);
      if (affordable.length) {
        return { text: `Here are some great reads under ${BV.formatPrice(max)}. 📚`, books: affordable, heading: `Under ${BV.formatPrice(max)}` };
      }
      return { text: `I couldn't find anything under ${BV.formatPrice(max)} right now, but here are some picks.`, books: pickBooks(null, 4), heading: 'Suggestions' };
    }

    if (cat) {
      const meta = BV.data.category(cat);
      const label = meta ? meta.name.replace(' Best Sellers', '') : cat;
      return {
        text: `Great choice! Here are some ${label.toLowerCase()} titles I think you'll enjoy. Check the panel on the right. →`,
        books: pickBooks(cat, 4),
        heading: label,
      };
    }

    if (t.includes('surprise') || t.includes('random') || t.includes('anything')) {
      return { text: "Here's a surprise mix from across our shelves. 🎲", books: pickBooks(null, 4), heading: 'Surprise picks' };
    }

    // Try matching a title/author directly
    const hits = BV.data.search(text, 4);
    if (hits.length) {
      return { text: `I found ${hits.length} book${hits.length > 1 ? 's' : ''} matching “${BV.escapeHtml(text)}”.`, books: hits, heading: 'Matches' };
    }

    return {
      text: "I'm still learning! For now I can suggest books by genre (horror, romance, sad endings, classics), by price, or by title. What are you in the mood for?",
      books: pickBooks(null, 4),
      heading: 'You might like',
    };
  }

  /** Async wrapper — swap this for a Mistral backend call later. */
  function getBotResponse(text) {
    return new Promise((resolve) => {
      const delay = 700 + Math.random() * 700;
      setTimeout(() => resolve(generateReply(text)), delay);
    });
  }

  async function handleSend(text) {
    text = (text || '').trim();
    if (!text || busy) return;
    busy = true;
    els.send.disabled = true;

    addMessage(BV.escapeHtml(text), 'user');
    els.input.value = '';
    els.input.style.height = 'auto';

    const typing = showTyping();
    els.loading.classList.add('show');

    try {
      const reply = await getBotResponse(text);
      typing.remove();
      addMessage(reply.text, 'bot');
      if (reply.books && reply.books.length) renderRecos(reply.books, reply.heading);
    } catch (e) {
      typing.remove();
      addMessage('Sorry, something went wrong. Please try again.', 'bot');
    } finally {
      els.loading.classList.remove('show');
      busy = false;
      els.send.disabled = false;
      els.input.focus();
    }
  }

  window.__pageInit = function ({ dataOk }) {
    els = {
      messages: document.getElementById('chat-messages'),
      input: document.getElementById('chat-input'),
      send: document.getElementById('chat-send'),
      chips: document.getElementById('chat-suggestions'),
      recoList: document.getElementById('reco-list'),
      recoSubtitle: document.getElementById('reco-subtitle'),
      loading: document.getElementById('chat-loading'),
    };
    if (!els.messages) return;

    // Suggestion chips
    els.chips.innerHTML = SUGGESTIONS.map(
      (s) => `<button class="chip" type="button">${BV.escapeHtml(s)}</button>`
    ).join('');
    els.chips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) handleSend(chip.textContent);
    });

    // Send handlers
    els.send.addEventListener('click', () => handleSend(els.input.value));
    els.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend(els.input.value);
      }
    });
    // auto-grow textarea
    els.input.addEventListener('input', () => {
      els.input.style.height = 'auto';
      els.input.style.height = Math.min(els.input.scrollHeight, 120) + 'px';
    });

    // Greeting + initial recommendations
    if (dataOk) {
      addMessage(
        "Hi! I'm the <strong>BookVista Assistant</strong> 📖 Ask me for a recommendation — by genre, mood, price or title.",
        'bot'
      );
      renderRecos(pickBooks(null, 4), 'Popular right now');
    } else {
      addMessage('The catalogue could not be loaded. Please run the site from a local server.', 'bot');
    }
  };
})();
