// This is an example of a test case for creating a POST API request using Dynamic req body and using
// Playwright and validating the response. The test uses a JSON file as the request body 
// and checks various aspects of the response, including status code, headers, and JSON body content.

import { test, expect } from "@playwright/test"
//import postRequest from "../testdata/API_Requests/post_req_body.json";

import { formatAPIRequest } from "../src/utils/APIHelper";
import path from "path";
import fs from "fs";
import { faker} from "@faker-js/faker";

test("Create POST api Dynamic request using JSON file in playwright", async ({ request }) => {

  // Read the JSON file and parse it into an object
  const postRequestFilePath = path.join(__dirname, "../testdata/API_Requests/Dynamic_post_apireq.json");
  const postRequest = JSON.parse(fs.readFileSync(postRequestFilePath, "utf-8"));

  const values=['testers talk playwright', 'testers talk api testing', '1000']

  // Format the API request body using the formatAPIRequest function
  const postAPIRequest = await formatAPIRequest(JSON.stringify(postRequest), values);

  // create post api request using playwright
  const postAPIResponse = await request.post("/booking", { data: JSON.parse(postAPIRequest) });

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

test("Create POST api Dynamic request using JSON file in playwright 2", async ({ request }) => {

  // Read the JSON file and parse it into an object
  const postRequestFilePath = path.join(__dirname, "../testdata/API_Requests/Dynamic_post_apireq.json");
  const postRequest = JSON.parse(fs.readFileSync(postRequestFilePath, "utf-8"));

  const firstName = faker.person.firstName(); // generates a random first name
  const lastName = faker.person.lastName(); // generates a random last name
  const price = faker.number.int({ min: 1000, max: 10000 }); // generates a random price

  const values=[firstName, lastName, price];

  // Format the API request body using the formatAPIRequest function
  const postAPIRequest = await formatAPIRequest(JSON.stringify(postRequest), values);

  // create post api request using playwright
  const postAPIResponse = await request.post("/booking", { data: JSON.parse(postAPIRequest) });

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

  expect(postAPIResponseBody.booking).toHaveProperty("firstname", firstName);

  expect(postAPIResponseBody.booking).toHaveProperty("lastname", lastName);

  // validate api response nested json obj
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkin","2018-01-01");

  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty("checkout","2019-01-01");

});