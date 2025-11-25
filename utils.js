export function formatCurrency (value) {
  try {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  } catch (err) {
    console.error(err)
    return 'Invalid currency'
  }
}

export function formatDate (date) {
  try {
    const result = new Intl.DateTimeFormat('sv-SE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'Europe/Stockholm'
    }).format(new Date(date))

    return result.replace('.', '')
  } catch (err) {
    console.error(err)
    return 'Invalid date'
  }
}
