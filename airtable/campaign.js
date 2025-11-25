import isNil from 'lodash/isNil'

function buildCampaign (record) {
  if (isNil(record) || !record.get('Brief. Kampanjnamn')) {
    return null
  }

  return {
    __id: record.getId(),
    id: (record.get('Sys. Kampanj-ID')?.toString() ?? '').trim(),
    autoId: (record.get('Sys. Autonumber')?.toString() ?? '').trim(),
    name: (record.get('Brief. Kampanjnamn')).trim(),
    startDate: (record.get('Brief. Start')?.toString() ?? '').trim(),
    endDate: (record.get('Brief. Slut')?.toString() ?? '').trim(),
    measurements: (record.get('Brief. Mätvärden')?.toString() ?? '').trim(),
    goal: (record.get('Brief. Mål')?.toString() ?? '').trim(),
    targetGroup: (record.get('Brief. Målgrupp & Geo')?.toString() ?? '').trim(),
    reportUrl: (record.get('Sys. GDS embed')?.toString() ?? '').trim()
  }
}

module.exports = (airtable) => {
  airtable.findCampaignsByUserAndYear = async (user, year) => {
    const records = await airtable.base('tblIjif3TvPC5ZNZr').select({
      filterByFormula: 'AND(' +
        `{Brief. Kund String} = '${airtable.escape(user.name)}', ` +
        'OR(' +
        `AND(IS_AFTER({Brief. Start}, '${year - 1}-12-31'), IS_BEFORE({Brief. Start}, '${year + 1}-01-01')), ` +
        `AND(IS_AFTER({Brief. Slut}, '${year - 1}-12-31'), IS_BEFORE({Brief. Slut}, '${year + 1}-01-01'))` +
        ')' +
        ')',
      sort: [
        { field: 'Brief. Start', direction: 'asc' },
        { field: 'Brief. Slut', direction: 'asc' },
        { field: 'Brief. Kampanjnamn', direction: 'asc' }
      ]
    }).all()

    const builtRecords = records.map(it => buildCampaign(it)).filter(it => it !== null)
    await airtable.attachCampaignRowsForCampaigns(builtRecords)
    return builtRecords
  }
}
