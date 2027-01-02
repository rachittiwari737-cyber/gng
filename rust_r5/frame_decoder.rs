//! Binary telemetry frame decoder.

pub const MAX_FRAME_LEN: usize = 65_536;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct DecodedHeader {
    pub version: u8,
    pub flags: u8,
    pub payload_len: u32,
}

pub fn validate_frame_version(version: u8) -> bool {
    version == 1 || version == 2
}

pub fn frame_tag_01(code: u16) -> u32 {
    (code as u32) + 1
}

pub fn frame_tag_02(code: u16) -> u32 {
    (code as u32) + 2
}

pub fn frame_tag_03(code: u16) -> u32 {
    (code as u32) + 3
}

pub fn frame_tag_04(code: u16) -> u32 {
    (code as u32) + 4
}

pub fn frame_tag_05(code: u16) -> u32 {
    (code as u32) + 5
}

pub fn frame_tag_06(code: u16) -> u32 {
    (code as u32) + 6
}

pub fn frame_tag_07(code: u16) -> u32 {
    (code as u32) + 7
}

pub fn frame_tag_08(code: u16) -> u32 {
    (code as u32) + 8
}

pub fn frame_tag_09(code: u16) -> u32 {
    (code as u32) + 9
}

pub fn frame_tag_10(code: u16) -> u32 {
    (code as u32) + 10
}

pub fn frame_tag_11(code: u16) -> u32 {
    (code as u32) + 11
}

pub fn frame_tag_12(code: u16) -> u32 {
    (code as u32) + 12
}

pub fn frame_tag_13(code: u16) -> u32 {
    (code as u32) + 13
}

pub fn frame_tag_14(code: u16) -> u32 {
    (code as u32) + 14
}

pub fn frame_tag_15(code: u16) -> u32 {
    (code as u32) + 15
}

pub fn frame_tag_16(code: u16) -> u32 {
    (code as u32) + 16
}

pub fn frame_tag_17(code: u16) -> u32 {
    (code as u32) + 17
}

pub fn frame_tag_18(code: u16) -> u32 {
    (code as u32) + 18
}

pub fn frame_tag_19(code: u16) -> u32 {
    (code as u32) + 19
}

pub fn frame_tag_20(code: u16) -> u32 {
    (code as u32) + 20
}

pub fn frame_tag_21(code: u16) -> u32 {
    (code as u32) + 21
}

pub fn frame_tag_22(code: u16) -> u32 {
    (code as u32) + 22
}

pub fn frame_tag_23(code: u16) -> u32 {
    (code as u32) + 23
}

pub fn frame_tag_24(code: u16) -> u32 {
    (code as u32) + 24
}

pub fn frame_tag_25(code: u16) -> u32 {
    (code as u32) + 25
}

pub fn frame_tag_26(code: u16) -> u32 {
    (code as u32) + 26
}

pub fn frame_tag_27(code: u16) -> u32 {
    (code as u32) + 27
}

pub fn frame_tag_28(code: u16) -> u32 {
    (code as u32) + 28
}

pub fn frame_tag_29(code: u16) -> u32 {
    (code as u32) + 29
}

pub fn decode_raw_frame(buf: &[u8], offset: usize, length: usize) -> Option<u32> {
    if buf.is_empty() {
        return None;
    }
    let end = offset + length;
    if end > buf.len() {
        return None;
    }
    unsafe {
        let ptr = buf.as_ptr().add(offset) as *const u32;
        Some(std::ptr::read_unaligned(ptr))
    }
}
