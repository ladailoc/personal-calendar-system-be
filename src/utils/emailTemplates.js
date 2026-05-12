/**
 * Email Templates - Các template HTML và text cho email
 */

export const createResetPasswordHtmlTemplate = (resetLink) => `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Đặt lại mật khẩu</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 20px; background-color: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #4338ca; margin-bottom: 10px; }
        .title { color: #374151; margin: 20px 0; }
        .button { display: inline-block; padding: 12px 30px; background-color: #4338ca; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        .warning { background-color: #fef3cd; padding: 15px; border-radius: 5px; border-left: 4px solid #fbbf24; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 14px; color: #6b7280; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">MyCalendar</div>
            <h1 class="title">Đặt lại mật khẩu của bạn</h1>
        </div>
        
        <p>Xin chào,</p>
        
        <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn. Click vào nút bên dưới để tạo mật khẩu mới:</p>
        
        <div style="text-align: center;">
            <a href="${resetLink}" class="button" style="color: white;">Đặt lại mật khẩu</a>
        </div>
        
        <div class="warning">
            <strong>⚠️ Lưu ý quan trọng:</strong>
            <ul>
                <li>Link này chỉ có hiệu lực trong <strong>10 phút</strong></li>
                <li>Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này</li>
                <li>Không chia sẻ link này với bất kỳ ai</li>
            </ul>
        </div>
        
        <p>Nếu nút không hoạt động, bạn có thể copy và paste link sau vào trình duyệt:</p>
        <p style="word-break: break-all; background-color: #f3f4f6; padding: 10px; border-radius: 5px;">
            ${resetLink}
        </p>
        
        <div class="footer">
            <p>Trân trọng,<br>
            Đội ngũ MyCalendar</p>
            
            <p><small>Email này được gửi tự động, vui lòng không trả lời.</small></p>
        </div>
    </div>
</body>
</html>
`;

export const createResetPasswordTextTemplate = (resetLink) => `
Đặt lại mật khẩu - MyCalendar

Xin chào,

Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.

Truy cập link sau để tạo mật khẩu mới:
${resetLink}

⚠️ Lưu ý quan trọng:
- Link này chỉ có hiệu lực trong 10 phút
- Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này
- Không chia sẻ link này với bất kỳ ai

Trân trọng,
Đội ngũ MyCalendar
`;

// Template cho email xác thực (có thể mở rộng sau)
export const createVerificationEmailTemplate = (verificationLink) => `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Xác thực email</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 20px; background-color: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #4338ca; margin-bottom: 10px; }
        .title { color: #374151; margin: 20px 0; }
        .button { display: inline-block; padding: 12px 30px; background-color: #059669; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 14px; color: #6b7280; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">MyCalendar</div>
            <h1 class="title">Xác thực địa chỉ email</h1>
        </div>
        
        <p>Xin chào,</p>
        
        <p>Cảm ơn bạn đã đăng ký MyCalendar! Vui lòng click vào nút bên dưới để xác thực địa chỉ email của bạn:</p>
        
        <div style="text-align: center;">
            <a href="${verificationLink}" class="button" style="color: white;">Xác thực Email</a>
        </div>
        
        <p>Nếu nút không hoạt động, bạn có thể copy và paste link sau vào trình duyệt:</p>
        <p style="word-break: break-all; background-color: #f3f4f6; padding: 10px; border-radius: 5px;">
            ${verificationLink}
        </p>
        
        <div class="footer">
            <p>Trân trọng,<br>
            Đội ngũ MyCalendar</p>
            
            <p><small>Email này được gửi tự động, vui lòng không trả lời.</small></p>
        </div>
    </div>
</body>
</html>
`;
