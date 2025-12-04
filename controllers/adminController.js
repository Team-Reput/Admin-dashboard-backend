import { getConnection } from "../config/db.js";

class Admin {
    constructor(_utility) {
        this.utility = _utility;
    }

    insertSalesTeam = async (req, res) => {
        try {
            const { 
                userid,
                fullname,
                department,
                role
            } = req.body;

            const query = `SELECT * FROM dbo.insert_sales_team($1, $2, $3, $4);`;

            const values = [
                userid,
                fullname,
                department,
                role
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertSalesOverview = async (req, res) => {
        try {
            const { 
                monthname,
                year,
                totalsales,
                projectsclosed,
                revenueacheived
            } = req.body;

            const query = `SELECT * FROM dbo.insert_sales_overview($1, $2, $3, $4, $5);`;

            const values = [
                monthname,
                year,
                totalsales,
                projectsclosed,
                revenueacheived
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertSalesMetric = async (req, res) => {
        try {
            const { 
                periodtype,
                year,
                totalprojects,
                pitchingclients,
                totalrevenue,
                teamcount
            } = req.body;

            const query = `SELECT * FROM dbo.insert_sales_metric($1, $2, $3, $4, $5, $6);`;

            const values = [
                periodtype,
                year,
                totalprojects,
                pitchingclients,
                totalrevenue,
                teamcount
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertSalesEntry = async (req, res) => {
        try {
            const { 
                entrydate,
                userid,
                leadstatus,
                pipelineprogress,
                obstacles,
                prjectid,
                newcustomers,
                offersmade,
                expectedrevenue,
                churnlostdeals
            } = req.body;

            const query = `SELECT * FROM dbo.insert_sales_entry($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);`;

            const values = [
                entrydate,
                userid,
                leadstatus,
                pipelineprogress,
                obstacles,
                prjectid,
                newcustomers,
                offersmade,
                expectedrevenue,
                churnlostdeals
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertProject = async (req, res) => {
        try {
            const { 
                projectname,
                clientid,
                salesteamid,
                premiumpitching,
                industrytype,
                pricing,
                fromdate,
                specificclientrequirements,
                status
            } = req.body;

            const query = `SELECT * FROM dbo.insert_projects($1, $2, $3, $4, $5, $6, $7, $8, $9);`;

            const values = [
                projectname,
                clientid,
                salesteamid,
                premiumpitching,
                industrytype,
                pricing,
                fromdate,
                specificclientrequirements,
                status
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertProjectOnboarding = async (req, res) => {
        try {
            const { 
                projectid,
                totalsteps,
                completedsteps
            } = req.body;

            const query = `SELECT * FROM dbo.insert_project_onboarding($1, $2, $3);`;

            const values = [
                projectid,
                totalsteps,
                completedsteps
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertClient = async (req, res) => {
        try {
            const { 
                clientname,
                industrytype,
                referralsource,
                description,
                isppremium
            } = req.body;

            const query = `SELECT * FROM dbo.insert_client($1, $2, $3, $4, $5);`;

            const values = [
                clientname,
                industrytype,
                referralsource,
                description,
                isppremium
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertMonthlyFinancial = async (req, res) => {
        try {
            const { 
                emailid,
                financialData
            } = req.body;

            const query = `SELECT * FROM dbo.fn_insert_monthly_financial_entry($1, $2);`;

            const values = [
                emailid,
                JSON.stringify(financialData)
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }

    insertUser = async (req, res) => {
        try {
            const { 
                userName,
                password,
                emailid
            } = req.body;

            const query = `SELECT * FROM dbo.fn_create_user($1, $2, $3);`;

            const values = [
                userName,
                password,
                emailid
            ];

            const pool = await getConnection(); 

            pool.query(query, values, (err, result) => {
                if (err) {
                    return this.utility.response.init(res, false, "Database error", { error: err });
                }

                const executed = this.utility.executed(result);

                if (executed.issuccessful) {
                    this.utility.response.init(res, true, executed.message, result.rows);
                } else {
                    this.utility.response.init(res, false, executed.message);
                }
            });

        } catch (error) {
            this.utility.response.init(res, false, "Something went wrong, please try again later", { error });
        }
    }
}

// Create utility object
// Adjust this based on your actual utility implementation
const utility = {
    response: {
        init: (res, success, message, data = null) => {
            res.json({ 
                success, 
                message, 
                data 
            });
        }
    },
    executed: (result) => {
        // Customize this based on your database response structure
        if (result && result.rows && result.rows.length > 0) {
            return { 
                issuccessful: true, 
                message: 'Operation completed successfully' 
            };
        }
        return { 
            issuccessful: false, 
            message: 'Operation failed' 
        };
    }
};

// Create admin instance
const adminInstance = new Admin(utility);

// Export bound methods
export const insertSalesTeam = adminInstance.insertSalesTeam.bind(adminInstance);
export const insertSalesOverview = adminInstance.insertSalesOverview.bind(adminInstance);
export const insertSalesMetric = adminInstance.insertSalesMetric.bind(adminInstance);
export const insertSalesEntry = adminInstance.insertSalesEntry.bind(adminInstance);
export const insertProject = adminInstance.insertProject.bind(adminInstance);
export const insertProjectOnboarding = adminInstance.insertProjectOnboarding.bind(adminInstance);
export const insertClient = adminInstance.insertClient.bind(adminInstance);
export const insertMonthlyFinancial = adminInstance.insertMonthlyFinancial.bind(adminInstance);
export const insertUser = adminInstance.insertUser.bind(adminInstance);