import pool from "../db.js";
import { isToken } from "../Validation/TokenValidation.js";

export async function getMainForm(req, res) {
    try {
        isToken(req, res); // Validate token

        const role = req.user.UserRole;

        if (role !== "1-Bank Officer") {
            res.status(401).json({ message: "Permission Error❗" });
            return;
        }

        const groupQuery = `SELECT * FROM holcemlk_nanosoft_banker_mobile.customergroup ;`
        const [groupRows] = await pool.execute(groupQuery);

        //  Separate main groups
        const mainGroups = groupRows.filter(group => group.GroupType === "M");
        

        //  Attach subgroups to each main group
        const groupedResult = mainGroups.map(main => {
            const subGroups = groupRows.filter(group => group.GroupType === "S"   &&     group.RelatedGroupCode === main.GroupCode
            );
            return {
                ...main,
                SubGroups: subGroups // new array added under main
            };
        });

        res.status(200).json({ message: groupedResult });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}



