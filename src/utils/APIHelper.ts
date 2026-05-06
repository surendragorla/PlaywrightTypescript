export async function formatAPIRequest(template: string, values: any[]): Promise<string> {

    return String(template).replace(/{(\d+)}/g, (match, p1) => {
        const index = parseInt(p1, 10);
        return index < values.length ? String(values[index]) : match;
    })
}

export async function getPOSTAPIRequestBody(fname: string, lname: string, price: number,
    deposit: boolean, checkin: string, checkout: string, needs: string) {

    const apiRequest : BookingAPI = {
        "firstname": fname,
        "lastname": lname,
        "totalprice": price,
        "depositpaid": deposit,
        "bookingdates": {
            "checkin": checkin,
            "checkout": checkout

        },
        "additionalneeds": needs
    }
    return apiRequest;
}