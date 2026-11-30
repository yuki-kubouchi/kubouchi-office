(function () {
  function trackContact(action, label) {
    if (typeof gtag !== 'function') return;
    gtag('event', action, {
      event_category: 'contact',
      event_label: label || document.body.dataset.pageLabel || location.pathname,
      page_path: location.pathname
    });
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

  document.addEventListener('DOMContentLoaded', function () {
    var params = getParams();
    var label = document.body.dataset.pageLabel || location.pathname;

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
      addHiddenField(form, 'source_page', location.pathname);
      addHiddenField(form, 'landing_page', location.href);
      Object.keys(params).forEach(function (name) {
        addHiddenField(form, name, params[name]);
      });

      form.addEventListener('submit', function () {
        trackContact('form_submit', label);
      });

      form.querySelectorAll('input[name="name"],input[name="email"],textarea[name="message"]').forEach(function (field) {
        if (field.type === 'text' || field.type === 'email' || field.tagName === 'TEXTAREA') {
          field.required = true;
        }
      });
    });
  });
})();
