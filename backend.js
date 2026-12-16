// Supabase submission handlers for the public Vaakora enquiry forms.
// The publishable key is safe for browser use; never use a secret/service_role key here.
(() => {
  const config = window.VAAKORA;
  const sdk = window.supabase;
  let client = null;

  try {
    if (config?.supabaseUrl && config?.supabasePublishableKey && sdk?.createClient) {
      client = sdk.createClient(config.supabaseUrl, config.supabasePublishableKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false
        }
      });
    }
  } catch (error) {
    console.error('Vaakora Supabase initialization failed:', error?.message || 'Unknown error');
  }

  function connectForm(form, kind) {
    if (!form) return;

    form.addEventListener('submit', async event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      const feedback = kind === 'project_brief'
        ? document.querySelector('#scopeError')
        : form.querySelector('.form-feedback');
      if (feedback) feedback.textContent = '';
      if (!form.reportValidity()) return;

      if (!client) {
        if (feedback) {
          feedback.textContent = 'We could not connect to the enquiry service. Your details are still here; please try again shortly.';
        }
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const consent = form.querySelector('[name="consent"]')?.checked === true;
      const assets = [...form.querySelectorAll('[name="asset"]:checked')].map(input => input.value);
      const languages = [...form.querySelectorAll('[name="language"]:checked')].map(input => input.value);

      if (kind === 'project_brief') {
        const issue = !assets.length ? 'Choose what you are working with.'
          : !languages.length && !(data.otherLanguage || '').trim()
            ? 'Choose at least one language or enter another language.'
            : !data.volume ? 'Choose the project volume.'
            : !data.timing ? 'Choose when you need the project.'
            : !consent ? 'Please allow us to contact you about this brief.'
            : '';
        if (issue) {
          if (feedback) feedback.textContent = issue;
          return;
        }
      }

      const row = kind === 'project_brief'
        ? {
            request_type: 'project_brief',
            name: (data.name || '').trim(),
            email: (data.email || '').trim(),
            assets,
            languages,
            other_language: (data.otherLanguage || '').trim() || null,
            volume: data.volume || null,
            timing: data.timing || null,
            scope_summary: document.querySelector('#scopeSummary')?.innerText || null,
            consent
          }
        : {
            request_type: 'contact_request',
            name: (data.name || '').trim(),
            email: (data.email || '').trim(),
            company: (data.company || '').trim() || null,
            service: data.service || null,
            brief: (data.brief || '').trim(),
            assets: [],
            languages: [],
            consent
          };

      const button = form.querySelector('button[type="submit"]');
      const oldLabel = button?.innerHTML || '';
      if (button) {
        button.disabled = true;
        button.textContent = 'Sending...';
      }

      try {
        const { error } = await client.from('inquiries').insert(row);
        if (error) throw error;

        if (kind === 'project_brief') {
          document.querySelector('#scopeNav').hidden = true;
          document.querySelector('#scopeSuccess').hidden = false;
          const successText = document.querySelector('#scopeSuccess span');
          if (successText) successText.textContent = `Thanks. Your brief was sent. We will get back to you at ${row.email}.`;
          form.querySelectorAll('input').forEach(input => { input.disabled = true; });
        } else {
          if (feedback) feedback.textContent = 'Thanks. Your enquiry was sent successfully.';
          form.reset();
        }
      } catch (error) {
        console.error('Vaakora enquiry submission failed:', error?.message || 'Unknown error');
        if (feedback) {
          feedback.textContent = 'We could not send your enquiry just now. Your details are still here; please try again.';
        }
      } finally {
        if (button) {
          button.disabled = false;
          button.innerHTML = oldLabel;
        }
      }
    }, true);
  }

  connectForm(document.querySelector('#scoperForm'), 'project_brief');
  connectForm(document.querySelector('#contactForm'), 'contact_request');
})();
