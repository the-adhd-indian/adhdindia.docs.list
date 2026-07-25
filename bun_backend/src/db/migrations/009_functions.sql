CREATE OR REPLACE FUNCTION generate_code(
    p_prefix TEXT,
    p_sequence TEXT,
    p_padding INTEGER DEFAULT 4
)
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
    next_number BIGINT;
BEGIN
    EXECUTE format(
        'SELECT nextval(%L)',
        p_sequence
    )
    INTO next_number;

    RETURN p_prefix || LPAD(next_number::TEXT, p_padding, '0');
END;
$$;


CREATE SEQUENCE user_code_seq
START 2;

CREATE SEQUENCE expert_code_seq
START 179;

CREATE SEQUENCE review_code_seq
START 225;

CREATE SEQUENCE submission_code_seq
START 1;