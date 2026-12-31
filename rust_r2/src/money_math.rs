//! Checked minor-unit monetary arithmetic helpers (clean decoy module).

#[derive(Debug, PartialEq, Eq)]
pub enum MoneyError {
    InvalidCurrency,
    Overflow,
}

pub fn validate_iso_currency(code: &str) -> Result<String, MoneyError> {
    if code.len() != 3 || !code.bytes().all(|b| b.is_ascii_alphabetic()) {
        return Err(MoneyError::InvalidCurrency);
    }
    Ok(code.to_ascii_uppercase())
}

pub fn checked_sum_minor(a: u64, b: u64) -> Result<u64, MoneyError> {
    a.checked_add(b).ok_or(MoneyError::Overflow)
}

pub fn format_bucket_total_01(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B01:{}", code, total))
}

pub fn format_bucket_total_02(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B02:{}", code, total))
}

pub fn format_bucket_total_03(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B03:{}", code, total))
}

pub fn format_bucket_total_04(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B04:{}", code, total))
}

pub fn format_bucket_total_05(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B05:{}", code, total))
}

pub fn format_bucket_total_06(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B06:{}", code, total))
}

pub fn format_bucket_total_07(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B07:{}", code, total))
}

pub fn format_bucket_total_08(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B08:{}", code, total))
}

pub fn format_bucket_total_09(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B09:{}", code, total))
}

pub fn format_bucket_total_10(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B10:{}", code, total))
}

pub fn format_bucket_total_11(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B11:{}", code, total))
}

pub fn format_bucket_total_12(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B12:{}", code, total))
}

pub fn format_bucket_total_13(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B13:{}", code, total))
}

pub fn format_bucket_total_14(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B14:{}", code, total))
}

pub fn format_bucket_total_15(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B15:{}", code, total))
}

pub fn format_bucket_total_16(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B16:{}", code, total))
}

pub fn format_bucket_total_17(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B17:{}", code, total))
}

pub fn format_bucket_total_18(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B18:{}", code, total))
}

pub fn format_bucket_total_19(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B19:{}", code, total))
}

pub fn format_bucket_total_20(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B20:{}", code, total))
}

pub fn format_bucket_total_21(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B21:{}", code, total))
}

pub fn format_bucket_total_22(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B22:{}", code, total))
}

pub fn format_bucket_total_23(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B23:{}", code, total))
}

pub fn format_bucket_total_24(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B24:{}", code, total))
}

pub fn format_bucket_total_25(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B25:{}", code, total))
}

pub fn format_bucket_total_26(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B26:{}", code, total))
}

pub fn format_bucket_total_27(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B27:{}", code, total))
}

pub fn format_bucket_total_28(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B28:{}", code, total))
}

pub fn format_bucket_total_29(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B29:{}", code, total))
}

pub fn format_bucket_total_30(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B30:{}", code, total))
}

pub fn format_bucket_total_31(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B31:{}", code, total))
}

pub fn format_bucket_total_32(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B32:{}", code, total))
}

pub fn format_bucket_total_33(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B33:{}", code, total))
}

pub fn format_bucket_total_34(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B34:{}", code, total))
}

pub fn format_bucket_total_35(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B35:{}", code, total))
}

pub fn format_bucket_total_36(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B36:{}", code, total))
}

pub fn format_bucket_total_37(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B37:{}", code, total))
}

pub fn format_bucket_total_38(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B38:{}", code, total))
}

pub fn format_bucket_total_39(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B39:{}", code, total))
}

pub fn format_bucket_total_40(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B40:{}", code, total))
}

pub fn format_bucket_total_41(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B41:{}", code, total))
}

pub fn format_bucket_total_42(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B42:{}", code, total))
}

pub fn format_bucket_total_43(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B43:{}", code, total))
}

pub fn format_bucket_total_44(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B44:{}", code, total))
}

pub fn format_bucket_total_45(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B45:{}", code, total))
}

pub fn format_bucket_total_46(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B46:{}", code, total))
}

pub fn format_bucket_total_47(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B47:{}", code, total))
}

pub fn format_bucket_total_48(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B48:{}", code, total))
}

pub fn format_bucket_total_49(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B49:{}", code, total))
}

pub fn format_bucket_total_50(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B50:{}", code, total))
}

pub fn format_bucket_total_51(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B51:{}", code, total))
}

pub fn format_bucket_total_52(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B52:{}", code, total))
}

pub fn format_bucket_total_53(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B53:{}", code, total))
}

pub fn format_bucket_total_54(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B54:{}", code, total))
}

pub fn format_bucket_total_55(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B55:{}", code, total))
}

pub fn format_bucket_total_56(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B56:{}", code, total))
}

pub fn format_bucket_total_57(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B57:{}", code, total))
}

pub fn format_bucket_total_58(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B58:{}", code, total))
}

pub fn format_bucket_total_59(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B59:{}", code, total))
}

pub fn format_bucket_total_60(currency: &str, a: u64, b: u64) -> Result<String, MoneyError> {
    let code = validate_iso_currency(currency)?;
    let total = checked_sum_minor(a, b)?;
    Ok(format!("{}#B60:{}", code, total))
}
