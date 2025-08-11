export const convertDateTime = (time: number, timeZone: string) => {
	const date = new Date(time * 1000);

	const formatter = new Intl.DateTimeFormat('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		day: '2-digit',
		month: '2-digit',
		year: '2-digit',
		timeZone,
	});
	const formattedDate = formatter.format(date);
	return formattedDate;
};
