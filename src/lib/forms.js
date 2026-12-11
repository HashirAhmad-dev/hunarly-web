export const emailOk = v => /^\S+@\S+\.\S{2,}$/.test(String(v).trim());
export const pkMobileOk = v => /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(String(v).replace(/[\s-]/g, ''));

// Focus the first field that failed validation.
export function focusFirstError(form, err) {
  const first = Object.keys(err)[0];
  if (!first) return;
  setTimeout(() => { const el = form.querySelector(`[name="${first}"]`); el && el.focus(); }, 30);
}

// Props for an input given the current error map.
export const fieldState = (err, name) => ({
  'aria-invalid': err[name] ? 'true' : 'false',
  className: err[name] ? 'is-invalid' : ''
});
