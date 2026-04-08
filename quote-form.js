/* =============================================
   THE GUTTER CO. — SHARED QUOTE FORM
   Supports URL parameter prefilling:
     ?name=John+Smith
     &phone=405-555-1234
     &email=john@example.com
     &service=Gutter+Installation
     &jobType=installation|guards|cleaning|repair
     &gutterLength=150
     &stories=1|2|3
     &city=Edmond
     &message=Need+new+gutters
   ============================================= */

(function () {
  'use strict';

  const SERVICES = [
    'Gutter Installation',
    'Gutter Guards',
    'Gutter Cleaning',
    'Gutter Repair',
    'Not Sure — Need Inspection'
  ];

  const STORIES = ['1 Story', '2 Stories', '3+ Stories'];

  const JOB_TYPE_MAP = {
    installation: 'Gutter Installation',
    guards: 'Gutter Guards',
    cleaning: 'Gutter Cleaning',
    repair: 'Gutter Repair',
    inspection: 'Not Sure — Need Inspection'
  };

  function getParams() {
    const params = {};
    new URLSearchParams(window.location.search).forEach((v, k) => {
      params[k.toLowerCase()] = decodeURIComponent(v);
    });
    return params;
  }

  function buildForm(container) {
    if (!container) return;

    const params = getParams();

    // Resolve service from either ?service= or ?jobType=
    let preService = params.service || '';
    if (!preService && params.jobtype) {
      preService = JOB_TYPE_MAP[params.jobtype.toLowerCase()] || '';
    }

    const html = `
      <form class="contact-form quote-form" novalidate>
        <div class="form-row">
          <div class="form-group">
            <label for="qf-name">Full Name</label>
            <input type="text" id="qf-name" name="name" placeholder="John Smith" required
              value="${escape(params.name || '')}" />
          </div>
          <div class="form-group">
            <label for="qf-phone">Phone Number</label>
            <input type="tel" id="qf-phone" name="phone" placeholder="405-000-0000" required
              value="${escape(params.phone || '')}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="qf-email">Email Address</label>
            <input type="email" id="qf-email" name="email" placeholder="you@example.com" required
              value="${escape(params.email || '')}" />
          </div>
          <div class="form-group">
            <label for="qf-city">City</label>
            <input type="text" id="qf-city" name="city" placeholder="Oklahoma City"
              value="${escape(params.city || '')}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="qf-service">Service Needed</label>
            <select id="qf-service" name="service">
              <option value="">Select a service...</option>
              ${SERVICES.map(s => `<option${s === preService ? ' selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="qf-stories">Home Stories</label>
            <select id="qf-stories" name="stories">
              <option value="">Select...</option>
              ${STORIES.map(s => {
                const val = s.charAt(0);
                const sel = params.stories === val ? ' selected' : '';
                return `<option value="${val}"${sel}>${s}</option>`;
              }).join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="qf-length">Estimated Gutter Length (ft) <span class="label-opt">optional</span></label>
            <input type="number" id="qf-length" name="gutterLength" placeholder="e.g. 150"
              min="0" value="${escape(params.gutterlength || '')}" />
          </div>
          <div class="form-group">
            <label for="qf-address">Street Address <span class="label-opt">optional</span></label>
            <input type="text" id="qf-address" name="address" placeholder="123 Main St"
              value="${escape(params.address || '')}" />
          </div>
        </div>
        <div class="form-group">
          <label for="qf-message">Additional Details <span class="label-opt">optional</span></label>
          <textarea id="qf-message" name="message" rows="3"
            placeholder="Tell us about your home or project...">${escape(params.message || '')}</textarea>
        </div>
        <button type="submit" class="btn btn--primary btn--full btn--lg">Send My Free Quote Request</button>
        <p class="form__note">No spam. No obligation. We respond within 24 hours.</p>
      </form>
      <div class="form-success">
        <div class="form-success__icon">✓</div>
        <h3>Request Sent!</h3>
        <p>We'll be in touch within 24 hours. For urgent needs, call us at <a href="tel:4055389422">405-538-9422</a>.</p>
      </div>
    `;

    container.innerHTML = html;

    const form = container.querySelector('form');
    const success = container.querySelector('.form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(function () {
        form.style.display = 'none';
        success.classList.add('visible');
      }, 1200);
    });
  }

  function escape(str) {
    var el = document.createElement('span');
    el.textContent = str;
    return el.innerHTML.replace(/"/g, '&quot;');
  }

  // Auto-init all containers with data-quote-form
  document.querySelectorAll('[data-quote-form]').forEach(buildForm);

  // Expose globally for manual init
  window.GutterCoQuoteForm = { init: buildForm, getParams: getParams };
})();
