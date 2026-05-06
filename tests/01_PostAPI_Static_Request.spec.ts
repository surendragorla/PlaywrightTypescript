// This is an example of a test case for creating a POST API request using Static req body and using
// Playwright and validating the response. The test uses a JSON file as the request body 
// and checks various aspects of the response, including status code, headers, and JSON body content.

import { test, expect } from "@playwright/test"
import postRequest from "../testdata/API_Requests/post_req_body.json";

test("Create POST api request using JSON file in playwright", async ({ request }) => {
  // create post api request using playwright
  const postAPIResponse = await request.post("/booking", { data: postRequest });

  // validate status code
  const postAPIResponseBody = await postAPIResponse.json();
  console.log('Post API responce is' + JSON.stringify(postAPIResponseBody, null, 2));

  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200);

  //Print the booking id from the reposnse
  const bookingID = postAPIResponseBody.bookingid;
  console.log('Booking ID is: ' + bookingID);

  //Print the header from response

  console.log('Content-Type header value is: ' + postAPIResponse.headers()["content-type"]);

  //Validate the api response header
  expect(postAPIResponse.headers()["content-type"]).toContain("application/json");

  //validate booking id is not null or grater than 0
  expect(bookingID).not.toBeNull();
  expect(bookingID).toBeGreaterThan(0);

  // // validate api response json body

  expect(postAPIResponseBody.booking).toHaveProperty("firstname", "testers talk playwright");

  expect(postAPIResponseBody.booking).toHaveProperty("lastname", "testers talk api testing");

  // validate api response nested json obj
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkin","2018-01-01");

  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkout","2019-01-01");

});