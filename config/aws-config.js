const {S3Client} = require("@aws-sdk/client-s3");
const {DynamoDBClient} = require("@aws-sdk/client-dynamodb");
const {DynamoDBDocument} = require("@aws-sdk/lib-dynamodb");

const info ={
    region: "ap-southeast-1",
    credentials: {
        accessKeyId: "AKIARWG53UI7IQK6KH7A",
        serectAccessKey: "LeLMor39UdJjecwW89syM7uTnZ+DTX0ZxS02mMyk",
    },
};

const s3Client = new S3Client(info);
const dynamoDbClient = DynamoDBDocument.from(new DynamoDBClient(info));

module.exports = {
    s3Client,dynamoDbClient,
};