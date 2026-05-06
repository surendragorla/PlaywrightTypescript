import { test, expect } from "@playwright/test"
//import postRequest from "../testdata/API_Requests/post_req_body.json";

import { getPOSTAPIRequestBody } from "../src/utils/APIHelper";
import { faker } from "@faker-js/faker";

test("Create GET api request using Playwright", async ({ request }) => {


    const firstName = faker.person.firstName(); // generates a random first name
    const lastName = faker.person.lastName(); // generates a random last name
    const price = faker.number.int({ min: 1000, max: 10000 }); // generates a random price

    const postAPIRequest = await getPOSTAPIRequestBody(firstName, lastName, price, true
        , "2018-01-01", "2019-01-01", "Breakfast");

    // create post api request using playwright
    const postAPIResponse = await request.post("/booking", { data: postAPIRequest });

    // validate status code
    const postAPIResponseBody = await postAPIResponse.json();
    console.log('Post API responce is' + JSON.stringify(postAPIResponseBody, null, 2));

    expect(postAPIResponse.statusText()).toBe("OK");
    expect(postAPIResponse.status()).toBe(200);

    //Print the header from response

    console.log('Content-Type header value is: ' + postAPIResponse.headers()["content-type"]);

    //Validate the api response header
    expect(postAPIResponse.headers()["content-type"]).toContain("application/json");

    //validate booking id is not null or grater than 0
    expect(postAPIResponseBody.bookingid).not.toBeNull();
    expect(postAPIResponseBody.bookingid).toBeGreaterThan(0);

    // // validate api response json body

    expect(postAPIResponseBody.booking).toHaveProperty("firstname", firstName);

    expect(postAPIResponseBody.booking).toHaveProperty("lastname", lastName);

    // validate api response nested json obj
    expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkin", "2018-01-01");

    expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01");

    //Print the booking id from the reposnse
    const bookingID = postAPIResponseBody.bookingid;
    console.log('Booking ID is: ' + bookingID);
    const getAPIResponse = await request.get(`/booking/${bookingID}`);
    //console.log('Get API responce is' + JSON.stringify(await getAPIResponse.json(), null, 2));

    //validate get api response json body
    const getAPIResponseBody = await getAPIResponse.json();
    console.log('Get API responce is' + JSON.stringify(getAPIResponseBody, null, 2));

    expect(getAPIResponseBody).toHaveProperty("firstname", firstName);
    expect(getAPIResponseBody).toHaveProperty("lastname", lastName);

    //Validate the get api response status code

    expect(getAPIResponse.ok()).toBeTruthy();
    expect(getAPIResponse.status()).toBe(200);


});