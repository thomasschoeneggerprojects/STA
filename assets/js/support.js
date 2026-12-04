(() => {
  'use strict';

  const state = {
    config: null,
    applicationId: 'STA',
    platformIds: new Set(),
    featureIds: new Set()
  };

  const elements = {};
  const staticTextOriginals = new WeakMap();
  const SUPPORT_TRANSLATIONS = {
    'Independent development': 'Unabhängige Entwicklung',
    'Support STA': 'STA unterstützen',
    'Back the work.': 'Unterstütze die Entwicklung.',
    'Shape what comes next.': 'Gestalte, was als Nächstes kommt.',
    'Support independent STA development and tell us which applications, platforms and features matter most to you. Your funding preferences travel with your Ko-fi contribution as a clear, machine-readable support code.': 'Unterstütze die unabhängige STA-Entwicklung und zeige uns, welche Anwendungen, Plattformen und Funktionen dir wichtig sind. Deine Förderwünsche werden als klarer, maschinenlesbarer Support-Code mit deinem Ko-fi-Beitrag übermittelt.',
    'Choose your priorities': 'Prioritäten wählen',
    'Go directly to Ko-fi': 'Direkt zu Ko-fi',
    'Every contribution helps—one-time or monthly.': 'Jeder Beitrag hilft – einmalig oder monatlich.',
    'PROJECT': 'PROJEKT',
    'PLATFORM': 'PLATTFORM',
    'FEATURE': 'FUNKTION',
    'PRIORITY': 'PRIORITÄT',
    'Help shape our development priorities': 'Hilf mit, unsere Entwicklungsprioritäten zu gestalten',
    'Your contribution helps us understand which applications, platforms and features matter most to our community.': 'Dein Beitrag hilft uns zu verstehen, welche Anwendungen, Plattformen und Funktionen unserer Community am wichtigsten sind.',
    'Selected funding preferences help guide our development priorities. They do not constitute a purchase, preorder, contractual commitment or guarantee of implementation or a specific release date.': 'Ausgewählte Förderwünsche helfen uns bei der Ausrichtung unserer Entwicklungsprioritäten. Sie sind kein Kauf, keine Vorbestellung, keine vertragliche Zusage und keine Garantie für eine Umsetzung oder einen bestimmten Veröffentlichungstermin.',
    'All contributions are processed through Ko-fi and received by STA. The selected support codes communicate your preferred funding allocation.': 'Alle Beiträge werden über Ko-fi abgewickelt und von STA empfangen. Die ausgewählten Support-Codes übermitteln deine bevorzugte Mittelverwendung.',
    'Funding preference builder': 'Förderwünsche zusammenstellen',
    'Choose where your support should': 'Wähle, wo deine Unterstützung',
    'make an impact.': 'wirken soll.',
    'Reset selection': 'Auswahl zurücksetzen',
    'Choose your application': 'Anwendung wählen',
    'Select one STA project. You can support it without adding any other preferences.': 'Wähle ein STA-Projekt. Du kannst es auch ohne weitere Angaben unterstützen.',
    'Choose your preferred platforms': 'Bevorzugte Plattformen wählen',
    'Select any platform you want to support. Status labels only appear where STA has published a status.': 'Wähle beliebige Plattformen aus. Statusangaben erscheinen nur, wenn STA einen Status veröffentlicht hat.',
    'Choose the features you want to support': 'Funktionen wählen, die du unterstützen möchtest',
    'Select as many priorities as you like. Application-specific options are potential funding directions, not implementation promises.': 'Wähle beliebig viele Prioritäten. Anwendungsspezifische Optionen sind mögliche Förderrichtungen und keine Umsetzungszusagen.',
    'Add an optional personal message': 'Optionale persönliche Nachricht hinzufügen',
    "Your note will appear below the generated support code. The complete message is checked against Ko-fi's current 280-character message field.": 'Deine Nachricht erscheint unter dem erzeugten Support-Code. Die vollständige Nachricht wird gegen das aktuelle Ko-fi-Limit von 280 Zeichen geprüft.',
    'Personal message': 'Persönliche Nachricht',
    'Optional': 'Optional',
    'Code and note must fit within 280 characters.': 'Code und Nachricht müssen zusammen in 280 Zeichen passen.',
    'Live review': 'Live-Übersicht',
    'Your funding preferences': 'Deine Förderwünsche',
    'Application': 'Anwendung',
    'Scope': 'Umfang',
    'Platforms': 'Plattformen',
    'Features': 'Funktionen',
    'Support code': 'Support-Code',
    'Copy code': 'Code kopieren',
    'Message for Ko-fi': 'Nachricht für Ko-fi',
    'Copy support message & continue to Ko-fi': 'Support-Nachricht kopieren & zu Ko-fi',
    'Copy support message only': 'Nur Support-Nachricht kopieren',
    'On Ko-fi, choose a one-time or monthly contribution and paste the copied text into the': 'Wähle auf Ko-fi einen einmaligen oder monatlichen Beitrag und füge den kopierten Text in das Feld',
    'Your message': 'Deine Nachricht',
    'field.': 'ein.',
    'Independent by design': 'Unabhängig aus Überzeugung',
    'Freedom means building products around quality—not the next short-lived trend.': 'Freiheit bedeutet, Produkte nach Qualität zu entwickeln – nicht nach dem nächsten kurzlebigen Trend.',
    'Your contribution gives STA more room for thoughtful decisions, continuous improvements and software people genuinely enjoy using.': 'Dein Beitrag gibt STA mehr Raum für durchdachte Entscheidungen, kontinuierliche Verbesserungen und Software, die Menschen wirklich gerne nutzen.',
    'Copy your support message': 'Support-Nachricht kopieren',
    'Automatic clipboard access is unavailable in this browser. Select and copy the message below, then continue to Ko-fi.': 'Der automatische Zugriff auf die Zwischenablage ist in diesem Browser nicht verfügbar. Markiere und kopiere die Nachricht und fahre anschließend mit Ko-fi fort.',
    'Close': 'Schließen',
    'Continue to Ko-fi': 'Weiter zu Ko-fi'
  };
  const SUPPORT_TRANSLATIONS_REVERSE = Object.fromEntries(
    Object.entries(SUPPORT_TRANSLATIONS).map(([english, german]) => [german, english])
  );

  const language = () => document.documentElement.lang === 'de' ? 'de' : 'en';
  const localized = (item, field) => language() === 'de' ? (item[`${field}De`] ?? item[field]) : item[field];
  const translated = (english, german) => language() === 'de' ? german : english;

  function translateStaticContent() {
    document.querySelectorAll('main, [data-copy-fallback]').forEach(root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          return node.parentElement?.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      let node;
      while ((node = walker.nextNode())) {
        const current = node.nodeValue;
        const trimmed = current.trim();
        if (!trimmed) continue;
        if (!staticTextOriginals.has(node)) {
          staticTextOriginals.set(node, SUPPORT_TRANSLATIONS_REVERSE[trimmed] ?? trimmed);
        }
        const original = staticTextOriginals.get(node);
        const replacement = language() === 'de' ? (SUPPORT_TRANSLATIONS[original] ?? original) : original;
        node.nodeValue = current.replace(trimmed, replacement);
      }
    });

    elements.personalMessage.placeholder = translated('Anything else you would like STA to know?', 'Möchtest du STA noch etwas mitteilen?');
    elements.completeMessage.setAttribute('aria-label', translated('Complete support message', 'Vollständige Support-Nachricht'));
    document.title = translated('Support STA | STA Software', 'STA unterstützen | STA Software');
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translated(
      'Support STA development and share which applications, platforms and features matter most to you.',
      'Unterstütze die STA-Entwicklung und teile uns mit, welche Anwendungen, Plattformen und Funktionen dir wichtig sind.'
    );
  }

  const byOrder = (left, right) => (left.order ?? 0) - (right.order ?? 0) || left.id.localeCompare(right.id);
  const enabled = item => item.enabled !== false;
  const getApplication = () => state.config.applications.find(app => app.id === state.applicationId);
  const getPlatforms = () => state.config.platforms.filter(enabled).sort(byOrder);
  const getGeneralFeatures = () => state.config.features.filter(enabled).sort(byOrder);
  const getApplicationFeatures = () => (state.config.applicationFeatures[state.applicationId] ?? []).filter(enabled).sort(byOrder);
  const getPlatformFeatures = () => {
    const applicationFeatures = state.config.platformFeatures?.[state.applicationId] ?? {};
    const sharedFeatures = state.config.platformFeatures?.['*'] ?? {};
    const selectedPlatformIds = new Set(orderedSelectedPlatforms().map(platform => platform.id));
    return [...selectedPlatformIds]
      .flatMap(platformId => [...(sharedFeatures[platformId] ?? []), ...(applicationFeatures[platformId] ?? [])])
      .filter(enabled)
      .sort(byOrder);
  };
  const getAllVisibleFeatures = () => {
    const features = [...getGeneralFeatures(), ...getApplicationFeatures(), ...getPlatformFeatures()];
    return features.filter((feature, index) => features.findIndex(candidate => candidate.id === feature.id) === index);
  };

  function cacheElements() {
    elements.applications = document.querySelector('[data-application-options]');
    elements.platforms = document.querySelector('[data-platform-options]');
    elements.featureGroups = document.querySelector('[data-feature-groups]');
    elements.personalMessage = document.querySelector('[data-personal-message]');
    elements.supportCode = document.querySelector('[data-support-code]');
    elements.completeMessage = document.querySelector('[data-complete-message]');
    elements.characterCount = document.querySelector('[data-character-count]');
    elements.messageHelp = document.querySelector('[data-message-help]');
    elements.validation = document.querySelector('[data-validation-message]');
    elements.continueButton = document.querySelector('[data-copy-and-continue]');
    elements.copyMessageButton = document.querySelector('[data-copy-message]');
    elements.summaryApplication = document.querySelector('[data-summary-application]');
    elements.summaryScope = document.querySelector('[data-summary-scope]');
    elements.summaryPlatforms = document.querySelector('[data-summary-platforms]');
    elements.summaryFeatures = document.querySelector('[data-summary-features]');
    elements.fallback = document.querySelector('[data-copy-fallback]');
    elements.fallbackMessage = document.querySelector('[data-fallback-message]');
  }

  function createChoiceInput(type, name, value, checked) {
    const input = document.createElement('input');
    input.className = 'choice-input';
    input.type = type;
    input.name = name;
    input.value = value;
    input.checked = checked;
    return input;
  }

  function renderApplications() {
    const fragment = document.createDocumentFragment();
    state.config.applications.filter(enabled).sort(byOrder).forEach(application => {
      const wrapper = document.createElement('div');
      const input = createChoiceInput('radio', 'support-application', application.id, application.id === state.applicationId);
      input.id = `support-app-${application.id.toLowerCase()}`;

      const label = document.createElement('label');
      label.className = 'application-card';
      label.htmlFor = input.id;

      const image = document.createElement('img');
      image.src = application.logo;
      image.alt = '';
      const copy = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = localized(application, 'name');
      const description = document.createElement('small');
      description.textContent = localized(application, 'description');
      copy.append(name, description);
      const mark = document.createElement('span');
      mark.className = 'selection-mark';
      mark.setAttribute('aria-hidden', 'true');
      label.append(image, copy, mark);
      wrapper.append(input, label);
      fragment.append(wrapper);

      input.addEventListener('change', () => {
        state.applicationId = application.id;
        const validFeatureIds = new Set([...getGeneralFeatures(), ...getApplicationFeatures()].map(feature => feature.id));
        state.featureIds = new Set([...state.featureIds].filter(id => validFeatureIds.has(id)));
        renderPlatforms();
        renderFeatureGroups();
        updateReview();
      });
    });
    elements.applications.replaceChildren(fragment);
  }

  function renderPlatforms() {
    const application = getApplication();
    const fragment = document.createDocumentFragment();
    getPlatforms().forEach(platform => {
      const wrapper = document.createElement('div');
      const input = createChoiceInput('checkbox', 'support-platform', platform.id, state.platformIds.has(platform.id));
      input.id = `support-platform-${platform.id.toLowerCase()}`;

      const label = document.createElement('label');
      label.className = 'platform-card';
      label.htmlFor = input.id;
      const icon = document.createElement('span');
      icon.className = 'platform-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = platform.icon;
      const copy = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = localized(platform, 'name');
      copy.append(name);

      const statusId = application.platformStatuses?.[platform.id];
      const status = statusId ? state.config.statuses[statusId] : null;
      if (status) {
        const statusLabel = document.createElement('span');
        statusLabel.className = `status-label ${status.tone ?? ''}`;
        statusLabel.textContent = localized(status, 'label');
        copy.append(statusLabel);
      }

      const mark = document.createElement('span');
      mark.className = 'check-mark';
      mark.setAttribute('aria-hidden', 'true');
      label.append(icon, copy, mark);
      wrapper.append(input, label);
      fragment.append(wrapper);

      input.addEventListener('change', () => {
        input.checked ? state.platformIds.add(platform.id) : state.platformIds.delete(platform.id);
        const validFeatureIds = new Set(getAllVisibleFeatures().map(feature => feature.id));
        state.featureIds = new Set([...state.featureIds].filter(id => validFeatureIds.has(id)));
        renderFeatureGroups();
        updateReview();
      });
    });
    elements.platforms.replaceChildren(fragment);
  }

  function renderFeatureGroups() {
    const features = getAllVisibleFeatures();
    const fragment = document.createDocumentFragment();
    state.config.featureCategories.filter(enabled).sort(byOrder).forEach((category, categoryIndex) => {
      const categoryFeatures = features.filter(feature => feature.category === category.id).sort(byOrder);
      if (!categoryFeatures.length) return;

      const details = document.createElement('details');
      details.className = 'feature-group';
      details.dataset.categoryId = category.id;
      details.open = categoryIndex === 0 || category.id === 'APP_SPECIFIC';
      const summary = document.createElement('summary');
      const title = document.createElement('span');
      title.className = 'feature-group-title';
      const strong = document.createElement('strong');
      strong.textContent = localized(category, 'name');
      const description = document.createElement('small');
      description.textContent = localized(category, 'description');
      title.append(strong, description);
      const count = document.createElement('span');
      count.className = 'feature-selected-count';
      count.dataset.categoryCount = category.id;
      summary.append(title, count);

      const grid = document.createElement('div');
      grid.className = 'feature-list-grid';
      categoryFeatures.forEach(feature => {
        const wrapper = document.createElement('div');
        const input = createChoiceInput('checkbox', 'support-feature', feature.id, state.featureIds.has(feature.id));
        input.id = `support-feature-${feature.id.toLowerCase()}`;
        const label = document.createElement('label');
        label.className = 'feature-card';
        label.htmlFor = input.id;
        const copy = document.createElement('span');
        const name = document.createElement('strong');
        name.textContent = localized(feature, 'name');
        const featureDescription = document.createElement('small');
        featureDescription.textContent = localized(feature, 'description');
        copy.append(name, featureDescription);
        const mark = document.createElement('span');
        mark.className = 'check-mark';
        mark.setAttribute('aria-hidden', 'true');
        label.append(copy, mark);
        wrapper.append(input, label);
        grid.append(wrapper);

        input.addEventListener('change', () => {
          input.checked ? state.featureIds.add(feature.id) : state.featureIds.delete(feature.id);
          updateFeatureCounts();
          updateReview();
        });
      });

      details.append(summary, grid);
      fragment.append(details);
    });
    elements.featureGroups.replaceChildren(fragment);
    updateFeatureCounts();
  }

  function updateFeatureCounts() {
    document.querySelectorAll('[data-category-count]').forEach(count => {
      const categoryId = count.dataset.categoryCount;
      const selectedCount = getAllVisibleFeatures().filter(feature => feature.category === categoryId && state.featureIds.has(feature.id)).length;
      count.textContent = selectedCount
        ? translated(`${selectedCount} selected`, `${selectedCount} ausgewählt`)
        : translated('None selected', 'Nichts ausgewählt');
    });
  }

  function orderedSelectedPlatforms() {
    return getPlatforms().filter(platform => state.platformIds.has(platform.id));
  }

  function orderedSelectedFeatures() {
    const categoryOrder = new Map(state.config.featureCategories.filter(enabled).sort(byOrder).map((category, index) => [category.id, index]));
    return getAllVisibleFeatures()
      .filter(feature => state.featureIds.has(feature.id))
      .sort((left, right) => (categoryOrder.get(left.category) - categoryOrder.get(right.category)) || byOrder(left, right));
  }

  function generateSupportCode() {
    const segments = [`STA-SUPPORT`, `V=${state.config.version}`, `APP=${state.applicationId}`];
    const platformIds = [...new Set(orderedSelectedPlatforms().map(platform => platform.id))];
    const featureIds = [...new Set(orderedSelectedFeatures().map(feature => feature.id))];
    if (platformIds.length) segments.push(`OS=${platformIds.join(',')}`);
    if (featureIds.length) segments.push(`FEATURES=${featureIds.join(',')}`);
    return `[${segments.join(';')}]`;
  }

  function getScopeLabel() {
    const hasPlatforms = state.platformIds.size > 0;
    const hasFeatures = state.featureIds.size > 0;
    if (hasPlatforms && hasFeatures) return translated('Combined platform and feature development', 'Kombinierte Plattform- und Funktionsentwicklung');
    if (hasPlatforms) return translated('Specific platform development', 'Gezielte Plattformentwicklung');
    if (hasFeatures) return translated('Specific feature development', 'Gezielte Funktionsentwicklung');
    return state.applicationId === 'STA'
      ? translated('General STA development', 'Allgemeine STA-Entwicklung')
      : translated('General application development', 'Allgemeine Anwendungsentwicklung');
  }

  function updateReview() {
    const application = getApplication();
    const platforms = orderedSelectedPlatforms();
    const features = orderedSelectedFeatures();
    const code = generateSupportCode();
    const note = elements.personalMessage.value.trim();
    const message = note ? `${code}\n${note}` : code;
    const maxLength = state.config.koFiMessageMaxLength;
    const isValid = message.length <= maxLength;
    const remainingForNote = Math.max(0, maxLength - code.length - 1);

    elements.supportCode.textContent = code;
    elements.completeMessage.value = message;
    elements.summaryApplication.textContent = localized(application, 'name');
    elements.summaryScope.textContent = getScopeLabel();
    elements.summaryPlatforms.textContent = platforms.length
      ? platforms.map(platform => localized(platform, 'name')).join(', ')
      : translated('No platform preference', 'Keine Plattformpräferenz');
    elements.summaryFeatures.textContent = features.length
      ? features.map(feature => localized(feature, 'name')).join(', ')
      : translated('No feature preference', 'Keine Funktionspräferenz');
    elements.characterCount.textContent = `${message.length} / ${maxLength}`;
    elements.characterCount.classList.toggle('is-over-limit', !isValid);
    elements.personalMessage.maxLength = Math.max(elements.personalMessage.value.length, remainingForNote);
    elements.messageHelp.textContent = code.length >= maxLength
      ? translated('The selected support code already exceeds Ko-fi’s message limit. Remove some preferences.', 'Der ausgewählte Support-Code überschreitet bereits das Ko-fi-Nachrichtenlimit. Entferne einige Wünsche.')
      : translated(`${remainingForNote} characters are available for your personal note with the current selections.`, `Für deine persönliche Nachricht sind mit der aktuellen Auswahl noch ${remainingForNote} Zeichen verfügbar.`);
    elements.messageHelp.classList.toggle('is-over-limit', !isValid);
    elements.validation.textContent = isValid
      ? translated('Ready to copy and continue.', 'Bereit zum Kopieren und Fortfahren.')
      : translated(`Message is ${message.length - maxLength} characters over Ko-fi’s 280-character limit.`, `Die Nachricht überschreitet das Ko-fi-Limit von 280 Zeichen um ${message.length - maxLength} Zeichen.`);
    elements.validation.classList.toggle('is-error', !isValid);
    elements.continueButton.disabled = !isValid;
    elements.copyMessageButton.disabled = !isValid;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Continue with the browser-compatible fallback below.
      }
    }

    const fallback = document.createElement('textarea');
    fallback.value = text;
    fallback.setAttribute('readonly', '');
    fallback.style.position = 'fixed';
    fallback.style.opacity = '0';
    document.body.append(fallback);
    fallback.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    fallback.remove();
    return copied;
  }

  function showManualFallback(text) {
    elements.fallbackMessage.value = text;
    elements.fallback.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => {
      elements.fallbackMessage.focus();
      elements.fallbackMessage.select();
    }, 0);
  }

  function closeManualFallback() {
    elements.fallback.hidden = true;
    document.body.style.overflow = '';
  }

  async function handleCopy(text, successMessage) {
    const copied = await copyText(text);
    if (copied) {
      elements.validation.textContent = successMessage;
      elements.validation.classList.remove('is-error');
      return true;
    }
    showManualFallback(text);
    elements.validation.textContent = translated(
      'Automatic copying is unavailable. Use the manual copy dialog.',
      'Automatisches Kopieren ist nicht verfügbar. Verwende den manuellen Kopierdialog.'
    );
    elements.validation.classList.add('is-error');
    return false;
  }

  function resetSelection() {
    state.applicationId = 'STA';
    state.platformIds.clear();
    state.featureIds.clear();
    elements.personalMessage.value = '';
    renderApplications();
    renderPlatforms();
    renderFeatureGroups();
    updateReview();
    document.querySelector('#support-app-sta')?.focus();
  }

  function bindStaticEvents() {
    elements.personalMessage.addEventListener('input', updateReview);
    document.querySelector('[data-reset-selection]').addEventListener('click', resetSelection);
    document.querySelector('[data-copy-code]').addEventListener('click', async event => {
      const copied = await handleCopy(generateSupportCode(), translated('Support code copied.', 'Support-Code kopiert.'));
      if (copied) {
        event.currentTarget.textContent = translated('Copied', 'Kopiert');
        window.setTimeout(() => { event.currentTarget.textContent = translated('Copy code', 'Code kopieren'); }, 1800);
      }
    });
    elements.copyMessageButton.addEventListener('click', () => handleCopy(
      elements.completeMessage.value,
      translated('Support message copied.', 'Support-Nachricht kopiert.')
    ));
    elements.continueButton.addEventListener('click', async () => {
      const copied = await handleCopy(
        elements.completeMessage.value,
        translated('Support message copied. Opening Ko-fi…', 'Support-Nachricht kopiert. Ko-fi wird geöffnet…')
      );
      if (copied) window.open(state.config.koFiUrl, '_blank', 'noopener,noreferrer');
    });
    document.querySelectorAll('[data-close-fallback]').forEach(button => button.addEventListener('click', closeManualFallback));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !elements.fallback.hidden) closeManualFallback();
    });
  }

  function validateConfiguration(config) {
    if (!config || !Array.isArray(config.applications) || !Array.isArray(config.platforms) || !Array.isArray(config.features)) {
      throw new Error('The support configuration is incomplete.');
    }
    const platformSpecificFeatures = Object.values(config.platformFeatures ?? {})
      .flatMap(platformMap => Object.values(platformMap ?? {}))
      .flat();
    const allIds = [
      ...config.applications.map(item => item.id),
      ...config.platforms.map(item => item.id),
      ...config.features.map(item => item.id),
      ...Object.values(config.applicationFeatures ?? {}).flat().map(item => item.id),
      ...platformSpecificFeatures.map(item => item.id)
    ];
    if (allIds.some(id => !/^[A-Z0-9_]+$/.test(id))) throw new Error('Support identifiers must be uppercase and machine-readable.');
    const applicationIds = config.applications.map(item => item.id);
    const platformIds = config.platforms.map(item => item.id);
    const featureIds = [...config.features, ...Object.values(config.applicationFeatures ?? {}).flat(), ...platformSpecificFeatures].map(item => item.id);
    if (new Set(applicationIds).size !== applicationIds.length) throw new Error('Application identifiers must be unique.');
    if (new Set(platformIds).size !== platformIds.length) throw new Error('Platform identifiers must be unique.');
    if (new Set(featureIds).size !== featureIds.length) throw new Error('Feature identifiers must be unique.');
  }

  function refreshLanguage() {
    if (!state.config) return;
    translateStaticContent();
    renderApplications();
    renderPlatforms();
    renderFeatureGroups();
    updateReview();
  }

  async function initialize() {
    cacheElements();
    try {
      const config = window.STA_SUPPORT_OPTIONS;
      if (!config) throw new Error('The support configuration script was not loaded.');
      validateConfiguration(config);
      state.config = config;
      if (!config.applications.some(app => app.id === state.applicationId && enabled(app))) {
        state.applicationId = config.applications.filter(enabled).sort(byOrder)[0].id;
      }
      translateStaticContent();
      renderApplications();
      renderPlatforms();
      renderFeatureGroups();
      bindStaticEvents();
      updateReview();
      window.addEventListener('sta:languagechange', refreshLanguage);
    } catch (error) {
      console.error(error);
      elements.applications.innerHTML = `<p class="validation-message is-error">${translated(
        'Funding options could not be loaded. You can still support STA directly on Ko-fi.',
        'Die Förderoptionen konnten nicht geladen werden. Du kannst STA weiterhin direkt über Ko-fi unterstützen.'
      )}</p>`;
      elements.continueButton.disabled = true;
      elements.copyMessageButton.disabled = true;
    }
  }

  document.addEventListener('DOMContentLoaded', initialize);
})();
