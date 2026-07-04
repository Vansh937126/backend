class apiresponse {
    constructor(
        statusCode,
        message = "success",
        data = null,
        success = true,
        res = null
    ) {
        this.statusCode = statusCode < 400 ? statusCode : 400;
        this.message = message;
        this.data = data;
        this.success = success;
        this.res = res;
    }
}