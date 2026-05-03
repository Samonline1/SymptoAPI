// Data import
const jsonData = require('../data.json');

// Usage helper
const { incrementUsage } = require('../services/usageInc');

// Controller
const searchDeficiency = async (req, res) => {

    // Local data
    const data = jsonData;

    // console.log(req.user.apiKey);

    try {
        // Query read
        const { keywords } = req.query;

        // console.log(keywords);

        // Input check
        if (!keywords) {
            return res.status(400).json({ error: "keywords query param is required" });
        }


        // Keyword parse
        const keywordArray = keywords.split(',').map(k => k.trim().toLowerCase());
        // console.log(keywordArray);

        // Filter helper
        const filterData = (keywords, data) => {
            return data?.deficiencies?.filter(deficiency => {
                return keywords.some(keyword =>
                    deficiency?.name?.includes(keyword) ||
                    deficiency?.supplements?.toLowerCase().includes(keyword)
                );
            })
        }

        // Search run
        const result = filterData(keywordArray, data);

        // console.log(result);

        // Empty check
        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No matching deficiency/supplements found'
            });
        }

        // Usage bump
        await incrementUsage(req.user.apiKey)

        // Success response
        res.json({
            success: true,
            count: result.length,
            data: result
        })

    } catch (error) {
        // Error response
        res.status(500).json({ error: error.message });
    }
}

// Export
module.exports = { searchDeficiency };
