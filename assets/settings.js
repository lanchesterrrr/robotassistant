// 在这里修改选项文案和默认值。发型、服装的选项键对应assets/images 中的图片文件名。
const CONFIG = {
  name: { label: '机器人助教名字', placeholder: '给助教起个名字' },
  groups: [
    {
      id: 'personality', label: '性格类型', defaultValue: 'patient',
      options: { patient: '温和耐心', efficient: '干脆高效' }
    },
    {
      id: 'voice', label: '声音类型', defaultValue: 'gentle',
      options: { gentle: '温柔', clear: '清爽', steady: '沉稳' }
    },
    {
      id: 'hair', label: '发型类型', defaultValue: 'straight',
      options: { straight: '短直发', curly: '短卷发' }
    },
    {
      id: 'clothing', label: '服装颜色', defaultValue: 'blue',
      options: { blue: '蓝色', white: '白色' }
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const { appearance, appearanceLabel } = document.body.dataset;
  const form = document.getElementById('settings');
  const optionGroups = document.getElementById('option-groups');
  const nameInput = document.getElementById('assistant-name');
  const nameError = document.getElementById('name-error');
  const portrait = document.getElementById('portrait');
  const confirmed = document.getElementById('confirmed');
  const confirmedTitle = document.getElementById('confirmed-title');
  const summary = document.getElementById('summary');
  const portraitGroups = ['hair', 'clothing'].map(id =>
    CONFIG.groups.find(group => group.id === id)
  );

  document.getElementById('name-label').textContent = CONFIG.name.label;
  nameInput.placeholder = CONFIG.name.placeholder;

  for (const group of CONFIG.groups) {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    const options = document.createElement('div');
    legend.textContent = group.label;
    options.className = 'options';
    for (const [value, label] of Object.entries(group.options)) {
      const choice = document.createElement('label');
      const radio = document.createElement('input');
      const caption = document.createElement('span');
      choice.className = 'choice';
      radio.type = 'radio';
      radio.name = group.id;
      radio.value = value;
      radio.required = true;
      radio.checked = value === group.defaultValue;
      caption.textContent = label;
      choice.append(radio, caption);
      options.append(choice);
    }
    fieldset.append(legend, options);
    optionGroups.append(fieldset);
  }

  function refreshPortrait() {
    const choices = portraitGroups.map(group => form.elements[group.id].value);
    const [hair, clothing] = choices;
    portrait.src = './assets/images/robot-' + [appearance, hair, clothing].join('-') + '.png';
    const labels = portraitGroups.map((group, index) => group.options[choices[index]]);
    portrait.alt = labels.join('、') + '的' + appearanceLabel + '机器人助教';
  }

  function makeSummaryRow(label, value) {
    const row = document.createElement('div');
    const key = document.createElement('dt');
    const result = document.createElement('dd');
    row.className = 'summary-row';
    key.textContent = label;
    result.textContent = value;
    row.append(key, result);
    return row;
  }

  refreshPortrait();
  form.addEventListener('change', event => {
    if (portraitGroups.some(group => group.id === event.target.name)) refreshPortrait();
  });
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
      nameInput.removeAttribute('aria-invalid');
      nameError.hidden = true;
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.setAttribute('aria-invalid', 'true');
      nameError.hidden = false;
      nameInput.focus();
      return;
    }
    nameInput.value = name;
    const selectedRows = CONFIG.groups.map(group =>
      makeSummaryRow(group.label, group.options[form.elements[group.id].value])
    );
    summary.replaceChildren(makeSummaryRow(CONFIG.name.label, name), ...selectedRows);
    form.hidden = true;
    confirmed.hidden = false;
    confirmedTitle.focus();
  });
  document.getElementById('edit').addEventListener('click', () => {
    confirmed.hidden = true;
    form.hidden = false;
    form.querySelector('input:checked').focus();
  });
});
