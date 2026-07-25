import { isThrowStatement } from "typescript";
import { supabaseAdmin } from "../db/supabase";
import { serverError } from "../utils/errors";

/**
 * Generates a unique code based on a prefix, sequence, and padding.
 * @param prefix - 
 *        - "MHP" for Mental Health Professionals,
 *        - "USR" for Users,
 *        - "RVW" for Reviews,
 *        - "SCH" for Suggestion for Change of Expert Details,
 *        - "SUB" for New Expert Submissions,
 * @param sequence
 *       - "expert_code_seq" for Mental Health Professionals,
 *       - "user_code_seq" for Users,
 *       - "review_code_seq" for Reviews,
 *       - "submission_code_seq" for Expert Submissions,  
 * @param padding
 *       - No of digits to pad the sequence number,
 *       - Default 4, can be increased
 * @returns
 *       - The next unique code in the format: {prefix}{padded_sequence_number}
 *       - Example: MHP0001, USR0001, RVW0001, SCH0001, SUB0001
 */

export async function generateCode(
    prefix: string, 
    sequence: string,
    padding = 4
): Promise<string> {
    const { data, error } = await supabaseAdmin.rpc(
        "generate_code",
        {
            p_prefix: prefix,
            p_sequence: sequence,
            p_padding: padding,
        }
    );
    
    if (error) throw serverError(error.message);

    return data as string;
}

    