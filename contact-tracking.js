(function () {
  function trackContact(action, label) {
    if (typeof gtag !== 'function') return;
    gtag('event', action, {
      event_category: 'contact',
      event_label: label || document.body.dataset.pageLabel || location.pathname,
      page_path: location.pathname,
      page_title: document.title
    });
  }

  function addMobileActionBar() {
    if (document.querySelector('.mobile-action-bar') || location.pathname.endsWith('card.html')) return;
    var style = document.createElement('style');
    style.textContent =
      '@media (max-width: 767px){body{padding-bottom:68px}.mobile-action-bar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:grid;grid-template-columns:1fr 1fr 1.35fr;background:#fff;border-top:1px solid #e2e8f0;box-shadow:0 -8px 24px rgba(15,23,42,.12);padding:8px env(safe-area-inset-right) calc(8px + env(safe-area-inset-bottom)) env(safe-area-inset-left);gap:6px}.mobile-action-bar a{min-height:52px;display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;border-radius:10px;font-size:13px;font-weight:800;line-height:1.2}.mobile-action-bar .phone{color:#0b2642;border:1px solid #cbd5e1;background:#fff}.mobile-action-bar .line{color:#0b2642;border:1px solid #86efac;background:#f0fdf4}.mobile-action-bar .consult{color:#fff;background:#f97316}}';
    document.head.appendChild(style);

    var bar = document.createElement('nav');
    bar.className = 'mobile-action-bar';
    bar.setAttribute('aria-label', 'お問い合わせショートカット');
    var consultHref = document.querySelector('#contact') ? '#contact' : '/index.html#contact';
    bar.innerHTML =
      '<a class="phone" href="tel:07084865686" aria-label="電話で相談する">電話する</a>' +
      '<a class="line" href="https://lin.ee/yWJLj8a" target="_blank" rel="noopener" aria-label="LINEで相談する">LINE相談</a>' +
      '<a class="consult" href="' + consultHref + '" aria-label="無料相談フォームへ移動">無料相談フォーム</a>';
    document.body.appendChild(bar);
  }

  function getParams() {
    var params = new URLSearchParams(location.search);
    var names = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    var result = {};

    names.forEach(function (name) {
      var value = params.get(name);
      if (value) {
        try { sessionStorage.setItem(name, value); } catch (error) {}
      }
      try {
        result[name] = params.get(name) || sessionStorage.getItem(name) || '';
      } catch (error) {
        result[name] = params.get(name) || '';
      }
    });

    return result;
  }

  function addHiddenField(form, name, value) {
    if (!value) return;
    var existing = form.querySelector('input[name="' + name + '"]');
    if (existing) {
      existing.value = value;
      return;
    }
    var input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  function addConsultationNotice(form) {
    if (form.querySelector('.consultation-notice')) return;
    var notice = document.createElement('div');
    notice.className = 'consultation-notice rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-gray-700 leading-relaxed';
    notice.innerHTML =
      '<p class="font-bold text-main-navy mb-1">ご相談前にご案内します</p>' +
      '<p>初回相談は無料です。所要目安は30分程度。ご予約後に必要資料をご案内し、対応可能な手続きと進め方を整理します。平日9:00〜18:00に受付ます。通常は営業日以内を目安に返信します。</p>';
    form.insertBefore(notice, form.firstChild);
  }

  function addPreferredContactField(form) {
    if (!form.action || form.method.toLowerCase() !== 'post') return;
    if (form.querySelector('select[name="preferred_contact"],input[name="preferred_contact"]')) return;
    var submitButton = form.querySelector('button[type="submit"],input[type="submit"]');
    if (!submitButton) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'preferred-contact-field';
    wrapper.innerHTML =
      '<label class="block text-sm font-bold text-main-navy mb-2" for="preferredContact">希望する連絡方法（任意）</label>' +
      '<select id="preferredContact" name="preferred_contact" class="w-full border border-gray-300 rounded-xl px-4 py-3">' +
      '<option value="">選択してください</option>' +
      '<option value="メール">メール</option>' +
      '<option value="電話">電話</option>' +
      '<option value="LINE">LINE</option>' +
      '</select>';
    submitButton.parentNode.insertBefore(wrapper, submitButton);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var params = getParams();
    var label = document.body.dataset.pageLabel || location.pathname;
    addMobileActionBar();

    document.querySelectorAll('form').forEach(function (form) {
      addHiddenField(form, 'referrer', document.referrer || '');
      addHiddenField(form, 'page_title', document.title);
      addHiddenField(form, 'submitted_at', new Date().toISOString());
      try {
        addHiddenField(form, 'diagnosis_summary', sessionStorage.getItem('diagnosis_summary') || '');
      } catch (error) {}
    });

    document.querySelectorAll('form').forEach(function (form) {
      var started = false;
      form.addEventListener('input', function () {
        if (started) return;
        started = true;
        trackContact('form_start', label);
      }, { once: false });
    });

    document.querySelectorAll('#diagnosisButton,#subsidyDiagnosis button').forEach(function (button) {
      button.addEventListener('click', function () {
        trackContact('subsidy_diagnosis_click', label);
      });
    });

    var measuredDepth = {};
    window.addEventListener('scroll', function () {
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      var percent = Math.round((window.scrollY / maxScroll) * 100);
      [50, 75, 90].forEach(function (depth) {
        if (percent >= depth && !measuredDepth[depth]) {
          measuredDepth[depth] = true;
          trackContact('scroll_' + depth, label);
        }
      });
    }, { passive: true });

    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
      link.addEventListener('click', function () { trackContact('phone_click', label); });
    });
    document.querySelectorAll('a[href*="lin.ee"],a[href*="line.me"]').forEach(function (link) {
      link.addEventListener('click', function () { trackContact('line_click', label); });
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
      link.addEventListener('click', function () { trackContact('email_click', label); });
    });
    document.querySelectorAll('a[href="#contact"]').forEach(function (link) {
      link.addEventListener('click', function () { trackContact('contact_cta_click', label); });
    });

    document.querySelectorAll('form').forEach(function (form) {
      addConsultationNotice(form);
      addPreferredContactField(form);
      addHiddenField(form, 'source_page', location.pathname);
      addHiddenField(form, 'landing_page', location.href);
      addHiddenField(form, '_subject', 'kubouchi-office.com｜' + label + 'のお問い合わせ');
      Object.keys(params).forEach(function (name) {
        addHiddenField(form, name, params[name]);
      });

      form.addEventListener('submit', function () {
        var submittedAt = form.querySelector('input[name="submitted_at"]');
        if (submittedAt) submittedAt.value = new Date().toISOString();
        var submitButton = form.querySelector('button[type="submit"],input[type="submit"]');
        if (submitButton) {
          var submitLabel = submitButton.textContent;
          submitButton.disabled = true;
          if (submitButton.tagName === 'BUTTON') submitButton.textContent = '送信中です…';
          setTimeout(function () {
            submitButton.disabled = false;
            if (submitButton.tagName === 'BUTTON' && submitButton.textContent === '送信中です…') {
              submitButton.textContent = submitLabel;
            }
          }, 12000);
        }
        trackContact('form_submit', label);
      });

      form.addEventListener('invalid', function () {
        trackContact('form_error', label);
      }, true);

      form.querySelectorAll('input[name="name"],input[name="email"],textarea[name="message"]').forEach(function (field) {
        if (field.type === 'text' || field.type === 'email' || field.tagName === 'TEXTAREA') {
          field.required = true;
        }
      });
    });
  });
})();
