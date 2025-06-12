import pool from "../db.js";
import { isToken } from "../Validation/TokenValidation.js";

export async function getMainForm(req, res) {//show full form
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

export async function getOnlyM(req, res) { //show MainGroup only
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
        
        res.status(200).json({ message: mainGroups });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Database connection unsuccessful ❓" });
        }
}



export async function getSubGroup(req, res) { //show Sub groups of a selected main group
    try {
        isToken(req, res); // Validate token
        const key = req.params.key;

        const role = req.user.UserRole;

        if (role !== "1-Bank Officer") {
            res.status(401).json({ message: "Permission Error❗" });
            return;
        }

        const groupQuery = `SELECT * FROM holcemlk_nanosoft_banker_mobile.customergroup ;`
        const [groupRows] = await pool.execute(groupQuery);

        //  Separate main groups
        const mainGroup = groupRows.find(group => group.GroupType === "M" && group.GroupCode === key);
        if (!mainGroup) {
            return res.status(404).json({ message: "Main group not found." });
        }


        const subGroups = groupRows.filter(group =>
            group.GroupType === "S" && group.RelatedGroupCode === key
        );

        return res.status(200).json({ subGroups });

        
        
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Database connection unsuccessful ❓" });
        }
}



function createNode(group, isFolder, children = []) {
    return {
        id: group.GroupCode,
        name: group.GroupName,
        isFolder: isFolder,
        children: children.length > 0 ? children : undefined
    };
}

export async function SideBar(req, res) {
    try {
        isToken(req, res); // Token check
      /*   const role = req.user.UserRole;

        if (role !== "1-Bank Officer") {
            return res.status(401).json({ message: "Permission Error❗" });
        } */

        const groupQuery = `SELECT * FROM holcemlk_nanosoft_banker_mobile.customergroup;`;
        const [groupRows] = await pool.execute(groupQuery);

        // Separate main groups
        const mainGroups = groupRows.filter(group => group.GroupType === "M");

        // Build tree structure
        const treeData = mainGroups.map(mainGroup => {
            const subGroups = groupRows.filter(
                group => group.GroupType === "S" && group.RelatedGroupCode === mainGroup.GroupCode
            );

            const subGroupNodes = subGroups.map(sub => createNode(sub, false));

            return createNode(mainGroup, true, subGroupNodes);
        });

        res.status(200).json(treeData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection unsuccessful ❓" });
    }
}

