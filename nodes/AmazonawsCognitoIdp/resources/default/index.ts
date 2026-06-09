import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Add Custom Attributes",
					"value": "Add Custom Attributes",
					"action": "Add Custom Attributes",
					"description": "Adds additional user attributes to the user pool schema.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes"
						}
					}
				},
				{
					"name": "Admin Add User To Group",
					"value": "Admin Add User To Group",
					"action": "Admin Add User To Group",
					"description": "<p>Adds the specified user to the specified group.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup"
						}
					}
				},
				{
					"name": "Admin Confirm Sign Up",
					"value": "Admin Confirm Sign Up",
					"action": "Admin Confirm Sign Up",
					"description": "<p>Confirms user registration as an admin without using a confirmation code. Works on any user.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp"
						}
					}
				},
				{
					"name": "Admin Create User",
					"value": "Admin Create User",
					"action": "Admin Create User",
					"description": "<p>Creates a new user in the specified user pool.</p> <p>If <code>MessageAction</code> isn't set, the default is to send a welcome message via email or phone (SMS).</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>This message is based on a template that you configured in your call to create or update a user pool. This template includes your custom sign-up instructions and placeholders for user name and temporary password.</p> <p>Alternatively, you can call <code>AdminCreateUser</code> with <code>SUPPRESS</code> for the <code>MessageAction</code> parameter, and Amazon Cognito won't send any email. </p> <p>In either case, the user will be in the <code>FORCE_CHANGE_PASSWORD</code> state until they sign in and change their password.</p> <p> <code>AdminCreateUser</code> requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser"
						}
					}
				},
				{
					"name": "Admin Delete User",
					"value": "Admin Delete User",
					"action": "Admin Delete User",
					"description": "<p>Deletes a user as an administrator. Works on any user.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser"
						}
					}
				},
				{
					"name": "Admin Delete User Attributes",
					"value": "Admin Delete User Attributes",
					"action": "Admin Delete User Attributes",
					"description": "<p>Deletes the user attributes in a user pool as an administrator. Works on any user.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes"
						}
					}
				},
				{
					"name": "Admin Disable Provider For User",
					"value": "Admin Disable Provider For User",
					"action": "Admin Disable Provider For User",
					"description": "<p>Prevents the user from signing in with the specified external (SAML or social) identity provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native username + password user, they can't use their password to sign in. If the user to deactivate is a linked external IdP user, any link between that user and an existing user is removed. When the external user signs in again, and the user is no longer attached to the previously linked <code>DestinationUser</code>, the user must create a new user account. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminLinkProviderForUser.html\">AdminLinkProviderForUser</a>.</p> <p>This action is enabled only for admin access and requires developer credentials.</p> <p>The <code>ProviderName</code> must match the value specified when creating an IdP for the pool. </p> <p>To deactivate a native username + password user, the <code>ProviderName</code> value must be <code>Cognito</code> and the <code>ProviderAttributeName</code> must be <code>Cognito_Subject</code>. The <code>ProviderAttributeValue</code> must be the name that is used in the user pool for the user.</p> <p>The <code>ProviderAttributeName</code> must always be <code>Cognito_Subject</code> for social IdPs. The <code>ProviderAttributeValue</code> must always be the exact subject that was used when the user was originally linked as a source user.</p> <p>For de-linking a SAML identity, there are two scenarios. If the linked identity has not yet been used to sign in, the <code>ProviderAttributeName</code> and <code>ProviderAttributeValue</code> must be the same values that were used for the <code>SourceUser</code> when the identities were originally linked using <code> AdminLinkProviderForUser</code> call. (If the linking was done with <code>ProviderAttributeName</code> set to <code>Cognito_Subject</code>, the same applies here). However, if the user has already signed in, the <code>ProviderAttributeName</code> must be <code>Cognito_Subject</code> and <code>ProviderAttributeValue</code> must be the subject of the SAML assertion.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser"
						}
					}
				},
				{
					"name": "Admin Disable User",
					"value": "Admin Disable User",
					"action": "Admin Disable User",
					"description": "<p>Deactivates a user and revokes all access tokens for the user. A deactivated user can't sign in, but still appears in the responses to <code>GetUser</code> and <code>ListUsers</code> API requests.</p> <p>You must make this API request with Amazon Web Services credentials that have <code>cognito-idp:AdminDisableUser</code> permissions.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser"
						}
					}
				},
				{
					"name": "Admin Enable User",
					"value": "Admin Enable User",
					"action": "Admin Enable User",
					"description": "<p>Enables the specified user as an administrator. Works on any user.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser"
						}
					}
				},
				{
					"name": "Admin Forget Device",
					"value": "Admin Forget Device",
					"action": "Admin Forget Device",
					"description": "<p>Forgets the device, as an administrator.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice"
						}
					}
				},
				{
					"name": "Admin Get Device",
					"value": "Admin Get Device",
					"action": "Admin Get Device",
					"description": "<p>Gets the device, as an administrator.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice"
						}
					}
				},
				{
					"name": "Admin Get User",
					"value": "Admin Get User",
					"action": "Admin Get User",
					"description": "<p>Gets the specified user by user name in a user pool as an administrator. Works on any user.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser"
						}
					}
				},
				{
					"name": "Admin Initiate Auth",
					"value": "Admin Initiate Auth",
					"action": "Admin Initiate Auth",
					"description": "<p>Initiates the authentication flow, as an administrator.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth"
						}
					}
				},
				{
					"name": "Admin Link Provider For User",
					"value": "Admin Link Provider For User",
					"action": "Admin Link Provider For User",
					"description": "<p>Links an existing user account in a user pool (<code>DestinationUser</code>) to an identity from an external IdP (<code>SourceUser</code>) based on a specified attribute name and value from the external IdP. This allows you to create a link from the existing user account to an external federated user identity that has not yet been used to sign in. You can then use the federated user identity to sign in as the existing user account. </p> <p> For example, if there is an existing user with a username and password, this API links that user to a federated user identity. When the user signs in with a federated user identity, they sign in as the existing user account.</p> <note> <p>The maximum number of federated identities linked to a user is five.</p> </note> <important> <p>Because this API allows a user with an external federated identity to sign in as an existing user in the user pool, it is critical that it only be used with external IdPs and provider attributes that have been trusted by the application owner.</p> </important> <p>This action is administrative and requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser"
						}
					}
				},
				{
					"name": "Admin List Devices",
					"value": "Admin List Devices",
					"action": "Admin List Devices",
					"description": "<p>Lists devices, as an administrator.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices"
						}
					}
				},
				{
					"name": "Admin List Groups For User",
					"value": "Admin List Groups For User",
					"action": "Admin List Groups For User",
					"description": "<p>Lists the groups that the user belongs to.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser"
						}
					}
				},
				{
					"name": "Admin List User Auth Events",
					"value": "Admin List User Auth Events",
					"action": "Admin List User Auth Events",
					"description": "A history of user activity and any risks detected as part of Amazon Cognito advanced security.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents"
						}
					}
				},
				{
					"name": "Admin Remove User From Group",
					"value": "Admin Remove User From Group",
					"action": "Admin Remove User From Group",
					"description": "<p>Removes the specified user from the specified group.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup"
						}
					}
				},
				{
					"name": "Admin Reset User Password",
					"value": "Admin Reset User Password",
					"action": "Admin Reset User Password",
					"description": "<p>Resets the specified user's password in a user pool as an administrator. Works on any user.</p> <p>When a developer calls this API, the current password is invalidated, so it must be changed. If a user tries to sign in after the API is called, the app will get a PasswordResetRequiredException exception back and should direct the user down the flow to reset the password, which is the same as the forgot password flow. In addition, if the user pool has phone verification selected and a verified phone number exists for the user, or if email verification is selected and a verified email exists for the user, calling this API will also result in sending a message to the end user with the code to change their password.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword"
						}
					}
				},
				{
					"name": "Admin Respond To Auth Challenge",
					"value": "Admin Respond To Auth Challenge",
					"action": "Admin Respond To Auth Challenge",
					"description": "<p>Responds to an authentication challenge, as an administrator.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge"
						}
					}
				},
				{
					"name": "Admin Set User MFA Preference",
					"value": "Admin Set User MFA Preference",
					"action": "Admin Set User MFA Preference",
					"description": "The user's multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference"
						}
					}
				},
				{
					"name": "Admin Set User Password",
					"value": "Admin Set User Password",
					"action": "Admin Set User Password",
					"description": "<p>Sets the specified user's password in a user pool as an administrator. Works on any user. </p> <p>The password can be temporary or permanent. If it is temporary, the user status enters the <code>FORCE_CHANGE_PASSWORD</code> state. When the user next tries to sign in, the InitiateAuth/AdminInitiateAuth response will contain the <code>NEW_PASSWORD_REQUIRED</code> challenge. If the user doesn't sign in before it expires, the user won't be able to sign in, and an administrator must reset their password. </p> <p>Once the user has set a new password, or the password is permanent, the user status is set to <code>Confirmed</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword"
						}
					}
				},
				{
					"name": "Admin Set User Settings",
					"value": "Admin Set User Settings",
					"action": "Admin Set User Settings",
					"description": " <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminSetUserMFAPreference.html\">AdminSetUserMFAPreference</a> instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings"
						}
					}
				},
				{
					"name": "Admin Update Auth Event Feedback",
					"value": "Admin Update Auth Event Feedback",
					"action": "Admin Update Auth Event Feedback",
					"description": "Provides feedback for an authentication event indicating if it was from a valid user. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback"
						}
					}
				},
				{
					"name": "Admin Update Device Status",
					"value": "Admin Update Device Status",
					"action": "Admin Update Device Status",
					"description": "<p>Updates the device status as an administrator.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus"
						}
					}
				},
				{
					"name": "Admin Update User Attributes",
					"value": "Admin Update User Attributes",
					"action": "Admin Update User Attributes",
					"description": "<p>Updates the specified user's attributes, including developer attributes, as an administrator. Works on any user.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>In addition to updating user attributes, this API can also be used to mark phone and email as verified.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes"
						}
					}
				},
				{
					"name": "Admin User Global Sign Out",
					"value": "Admin User Global Sign Out",
					"action": "Admin User Global Sign Out",
					"description": "<p>Signs out a user from all devices. You must sign <code>AdminUserGlobalSignOut</code> requests with Amazon Web Services credentials. It also invalidates all refresh tokens that Amazon Cognito has issued to a user. The user's current access and ID tokens remain valid until they expire. By default, access and ID tokens expire one hour after they're issued. A user can still use a hosted UI cookie to retrieve new tokens for the duration of the cookie validity period of 1 hour.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut"
						}
					}
				},
				{
					"name": "Associate Software Token",
					"value": "Associate Software Token",
					"action": "Associate Software Token",
					"description": "<p>Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an <code>AssociateSoftwareToken</code> request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito.</p> <note> <p>Amazon Cognito disassociates an existing software token when you verify the new token in a <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifySoftwareToken.html\"> VerifySoftwareToken</a> API request. If you don't verify the software token and your user pool doesn't require MFA, the user can then authenticate with user name and password credentials alone. If your user pool requires TOTP MFA, Amazon Cognito generates an <code>MFA_SETUP</code> or <code>SOFTWARE_TOKEN_SETUP</code> challenge each time your user signs. Complete setup with <code>AssociateSoftwareToken</code> and <code>VerifySoftwareToken</code>.</p> <p>After you set up software token MFA for your user, Amazon Cognito generates a <code>SOFTWARE_TOKEN_MFA</code> challenge when they authenticate. Respond to this challenge with your user's TOTP.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken"
						}
					}
				},
				{
					"name": "Change Password",
					"value": "Change Password",
					"action": "Change Password",
					"description": "Changes the password for a specified user in a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword"
						}
					}
				},
				{
					"name": "Confirm Device",
					"value": "Confirm Device",
					"action": "Confirm Device",
					"description": "Confirms tracking of the device. This API call is the call that begins device tracking.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice"
						}
					}
				},
				{
					"name": "Confirm Forgot Password",
					"value": "Confirm Forgot Password",
					"action": "Confirm Forgot Password",
					"description": "Allows a user to enter a confirmation code to reset a forgotten password.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword"
						}
					}
				},
				{
					"name": "Confirm Sign Up",
					"value": "Confirm Sign Up",
					"action": "Confirm Sign Up",
					"description": "Confirms registration of a new user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp"
						}
					}
				},
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create Group",
					"description": "<p>Creates a new group in the specified user pool.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup"
						}
					}
				},
				{
					"name": "Create Identity Provider",
					"value": "Create Identity Provider",
					"action": "Create Identity Provider",
					"description": "Creates an IdP for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider"
						}
					}
				},
				{
					"name": "Create Resource Server",
					"value": "Create Resource Server",
					"action": "Create Resource Server",
					"description": "Creates a new OAuth2.0 resource server and defines custom scopes within it.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer"
						}
					}
				},
				{
					"name": "Create User Import Job",
					"value": "Create User Import Job",
					"action": "Create User Import Job",
					"description": "Creates the user import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob"
						}
					}
				},
				{
					"name": "Create User Pool",
					"value": "Create User Pool",
					"action": "Create User Pool",
					"description": "<p>Creates a new Amazon Cognito user pool and sets the password policy for the pool.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool"
						}
					}
				},
				{
					"name": "Create User Pool Client",
					"value": "Create User Pool Client",
					"action": "Create User Pool Client",
					"description": "<p>Creates the user pool client.</p> <p>When you create a new user pool client, token revocation is automatically activated. For more information about revoking tokens, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html\">RevokeToken</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient"
						}
					}
				},
				{
					"name": "Create User Pool Domain",
					"value": "Create User Pool Domain",
					"action": "Create User Pool Domain",
					"description": "Creates a new domain for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain"
						}
					}
				},
				{
					"name": "Delete Group",
					"value": "Delete Group",
					"action": "Delete Group",
					"description": "<p>Deletes a group.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup"
						}
					}
				},
				{
					"name": "Delete Identity Provider",
					"value": "Delete Identity Provider",
					"action": "Delete Identity Provider",
					"description": "Deletes an IdP for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider"
						}
					}
				},
				{
					"name": "Delete Resource Server",
					"value": "Delete Resource Server",
					"action": "Delete Resource Server",
					"description": "Deletes a resource server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete User",
					"description": "Allows a user to delete himself or herself.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser"
						}
					}
				},
				{
					"name": "Delete User Attributes",
					"value": "Delete User Attributes",
					"action": "Delete User Attributes",
					"description": "Deletes the attributes for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes"
						}
					}
				},
				{
					"name": "Delete User Pool",
					"value": "Delete User Pool",
					"action": "Delete User Pool",
					"description": "Deletes the specified Amazon Cognito user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool"
						}
					}
				},
				{
					"name": "Delete User Pool Client",
					"value": "Delete User Pool Client",
					"action": "Delete User Pool Client",
					"description": "Allows the developer to delete the user pool client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient"
						}
					}
				},
				{
					"name": "Delete User Pool Domain",
					"value": "Delete User Pool Domain",
					"action": "Delete User Pool Domain",
					"description": "Deletes a domain for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain"
						}
					}
				},
				{
					"name": "Describe Identity Provider",
					"value": "Describe Identity Provider",
					"action": "Describe Identity Provider",
					"description": "Gets information about a specific IdP.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider"
						}
					}
				},
				{
					"name": "Describe Resource Server",
					"value": "Describe Resource Server",
					"action": "Describe Resource Server",
					"description": "Describes a resource server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer"
						}
					}
				},
				{
					"name": "Describe Risk Configuration",
					"value": "Describe Risk Configuration",
					"action": "Describe Risk Configuration",
					"description": "Describes the risk configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration"
						}
					}
				},
				{
					"name": "Describe User Import Job",
					"value": "Describe User Import Job",
					"action": "Describe User Import Job",
					"description": "Describes the user import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob"
						}
					}
				},
				{
					"name": "Describe User Pool",
					"value": "Describe User Pool",
					"action": "Describe User Pool",
					"description": "Returns the configuration information and metadata of the specified user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool"
						}
					}
				},
				{
					"name": "Describe User Pool Client",
					"value": "Describe User Pool Client",
					"action": "Describe User Pool Client",
					"description": "Client method for returning the configuration information and metadata of the specified user pool app client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient"
						}
					}
				},
				{
					"name": "Describe User Pool Domain",
					"value": "Describe User Pool Domain",
					"action": "Describe User Pool Domain",
					"description": "Gets information about a domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain"
						}
					}
				},
				{
					"name": "Forget Device",
					"value": "Forget Device",
					"action": "Forget Device",
					"description": "Forgets the specified device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice"
						}
					}
				},
				{
					"name": "Forgot Password",
					"value": "Forgot Password",
					"action": "Forgot Password",
					"description": "<p>Calling this API causes a message to be sent to the end user with a confirmation code that is required to change the user's password. For the <code>Username</code> parameter, you can use the username or user alias. The method used to send the confirmation code is sent according to the specified AccountRecoverySetting. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-recover-a-user-account.html\">Recovering User Accounts</a> in the <i>Amazon Cognito Developer Guide</i>. If neither a verified phone number nor a verified email exists, an <code>InvalidParameterException</code> is thrown. To use the confirmation code for resetting the password, call <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ConfirmForgotPassword.html\">ConfirmForgotPassword</a>. </p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword"
						}
					}
				},
				{
					"name": "Get CSV Header",
					"value": "Get CSV Header",
					"action": "Get CSV Header",
					"description": "Gets the header information for the comma-separated value (CSV) file to be used as input for the user import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader"
						}
					}
				},
				{
					"name": "Get Device",
					"value": "Get Device",
					"action": "Get Device",
					"description": "Gets the device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice"
						}
					}
				},
				{
					"name": "Get Group",
					"value": "Get Group",
					"action": "Get Group",
					"description": "<p>Gets a group.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup"
						}
					}
				},
				{
					"name": "Get Identity Provider By Identifier",
					"value": "Get Identity Provider By Identifier",
					"action": "Get Identity Provider By Identifier",
					"description": "Gets the specified IdP.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier"
						}
					}
				},
				{
					"name": "Get Signing Certificate",
					"value": "Get Signing Certificate",
					"action": "Get Signing Certificate",
					"description": "<p>This method takes a user pool ID, and returns the signing certificate. The issued certificate is valid for 10 years from the date of issue.</p> <p>Amazon Cognito issues and assigns a new signing certificate annually. This process returns a new value in the response to <code>GetSigningCertificate</code>, but doesn't invalidate the original certificate.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate"
						}
					}
				},
				{
					"name": "Get UI Customization",
					"value": "Get UI Customization",
					"action": "Get UI Customization",
					"description": "Gets the user interface (UI) Customization information for a particular app client's app UI, if any such information exists for the client. If nothing is set for the particular client, but there is an existing pool level customization (the app <code>clientId</code> is <code>ALL</code>), then that information is returned. If nothing is present, then an empty shape is returned.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization"
						}
					}
				},
				{
					"name": "Get User",
					"value": "Get User",
					"action": "Get User",
					"description": "Gets the user attributes and metadata for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser"
						}
					}
				},
				{
					"name": "Get User Attribute Verification Code",
					"value": "Get User Attribute Verification Code",
					"action": "Get User Attribute Verification Code",
					"description": "<p>Generates a user attribute verification code for the specified attribute name. Sends a message to a user with a code that they must return in a VerifyUserAttribute request.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode"
						}
					}
				},
				{
					"name": "Get User Pool Mfa Config",
					"value": "Get User Pool Mfa Config",
					"action": "Get User Pool Mfa Config",
					"description": "Gets the user pool multi-factor authentication (MFA) configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig"
						}
					}
				},
				{
					"name": "Global Sign Out",
					"value": "Global Sign Out",
					"action": "Global Sign Out",
					"description": "Signs out users from all devices. It also invalidates all refresh tokens that Amazon Cognito has issued to a user. A user can still use a hosted UI cookie to retrieve new tokens for the duration of the 1-hour cookie validity period.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut"
						}
					}
				},
				{
					"name": "Initiate Auth",
					"value": "Initiate Auth",
					"action": "Initiate Auth",
					"description": "<p>Initiates sign-in for a user in the Amazon Cognito user directory. You can't sign in a user with a federated IdP with <code>InitiateAuth</code>. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-identity-federation.html\"> Adding user pool sign-in through a third party</a>.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth"
						}
					}
				},
				{
					"name": "List Devices",
					"value": "List Devices",
					"action": "List Devices",
					"description": "Lists the sign-in devices that Amazon Cognito has registered to the current user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices"
						}
					}
				},
				{
					"name": "List Groups",
					"value": "List Groups",
					"action": "List Groups",
					"description": "<p>Lists the groups associated with a user pool.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups"
						}
					}
				},
				{
					"name": "List Identity Providers",
					"value": "List Identity Providers",
					"action": "List Identity Providers",
					"description": "Lists information about all IdPs for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders"
						}
					}
				},
				{
					"name": "List Resource Servers",
					"value": "List Resource Servers",
					"action": "List Resource Servers",
					"description": "Lists the resource servers for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Lists the tags that are assigned to an Amazon Cognito user pool.</p> <p>A tag is a label that you can apply to user pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>You can use this action up to 10 times per second, per account.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource"
						}
					}
				},
				{
					"name": "List User Import Jobs",
					"value": "List User Import Jobs",
					"action": "List User Import Jobs",
					"description": "Lists the user import jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs"
						}
					}
				},
				{
					"name": "List User Pool Clients",
					"value": "List User Pool Clients",
					"action": "List User Pool Clients",
					"description": "Lists the clients that have been created for the specified user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients"
						}
					}
				},
				{
					"name": "List User Pools",
					"value": "List User Pools",
					"action": "List User Pools",
					"description": "Lists the user pools associated with an Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools"
						}
					}
				},
				{
					"name": "List Users",
					"value": "List Users",
					"action": "List Users",
					"description": "Lists the users in the Amazon Cognito user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers"
						}
					}
				},
				{
					"name": "List Users In Group",
					"value": "List Users In Group",
					"action": "List Users In Group",
					"description": "<p>Lists the users in the specified group.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup"
						}
					}
				},
				{
					"name": "Resend Confirmation Code",
					"value": "Resend Confirmation Code",
					"action": "Resend Confirmation Code",
					"description": "<p>Resends the confirmation (for confirmation of registration) to a specific user in the user pool.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode"
						}
					}
				},
				{
					"name": "Respond To Auth Challenge",
					"value": "Respond To Auth Challenge",
					"action": "Respond To Auth Challenge",
					"description": "<p>Responds to the authentication challenge.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge"
						}
					}
				},
				{
					"name": "Revoke Token",
					"value": "Revoke Token",
					"action": "Revoke Token",
					"description": "Revokes all of the access tokens generated by, and at the same time as, the specified refresh token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user APIs, or to authorize access to your resource server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken"
						}
					}
				},
				{
					"name": "Set Risk Configuration",
					"value": "Set Risk Configuration",
					"action": "Set Risk Configuration",
					"description": "<p>Configures actions on detected risks. To delete the risk configuration for <code>UserPoolId</code> or <code>ClientId</code>, pass null values for all four configuration types.</p> <p>To activate Amazon Cognito advanced security features, update the user pool to include the <code>UserPoolAddOns</code> key<code>AdvancedSecurityMode</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration"
						}
					}
				},
				{
					"name": "Set UI Customization",
					"value": "Set UI Customization",
					"action": "Set UI Customization",
					"description": "<p>Sets the user interface (UI) customization information for a user pool's built-in app UI.</p> <p>You can specify app UI customization settings for a single client (with a specific <code>clientId</code>) or for all clients (by setting the <code>clientId</code> to <code>ALL</code>). If you specify <code>ALL</code>, the default configuration is used for every client that has no previously set UI customization. If you specify UI customization settings for a particular client, it will no longer return to the <code>ALL</code> configuration.</p> <note> <p>To use this API, your user pool must have a domain associated with it. Otherwise, there is no place to host the app's pages, and the service will throw an error.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization"
						}
					}
				},
				{
					"name": "Set User MFA Preference",
					"value": "Set User MFA Preference",
					"action": "Set User MFA Preference",
					"description": "Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference"
						}
					}
				},
				{
					"name": "Set User Pool Mfa Config",
					"value": "Set User Pool Mfa Config",
					"action": "Set User Pool Mfa Config",
					"description": "<p>Sets the user pool multi-factor authentication (MFA) configuration.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig"
						}
					}
				},
				{
					"name": "Set User Settings",
					"value": "Set User Settings",
					"action": "Set User Settings",
					"description": " <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can't use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserMFAPreference.html\">SetUserMFAPreference</a> instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings"
						}
					}
				},
				{
					"name": "Sign Up",
					"value": "Sign Up",
					"action": "Sign Up",
					"description": "<p>Registers the user in the specified user pool and creates a user name, password, and user attributes.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp"
						}
					}
				},
				{
					"name": "Start User Import Job",
					"value": "Start User Import Job",
					"action": "Start User Import Job",
					"description": "Starts the user import.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob"
						}
					}
				},
				{
					"name": "Stop User Import Job",
					"value": "Stop User Import Job",
					"action": "Stop User Import Job",
					"description": "Stops the user import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a key and value, both of which you define. A key is a general category for more specific values. For example, if you have two versions of a user pool, one for testing and another for production, you might assign an <code>Environment</code> tag key to both user pools. The value of this key might be <code>Test</code> for one user pool, and <code>Production</code> for the other.</p> <p>Tags are useful for cost tracking and access control. You can activate your tags so that they appear on the Billing and Cost Management console, where you can track the costs associated with your user pools. In an Identity and Access Management policy, you can constrain permissions for user pools based on specific tags or tag values.</p> <p>You can use this action up to 5 times per second, per account. A user pool can have as many as 50 tags.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes the specified tags from an Amazon Cognito user pool. You can use this action up to 5 times per second, per account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource"
						}
					}
				},
				{
					"name": "Update Auth Event Feedback",
					"value": "Update Auth Event Feedback",
					"action": "Update Auth Event Feedback",
					"description": "Provides the feedback for an authentication event, whether it was from a valid user or not. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback"
						}
					}
				},
				{
					"name": "Update Device Status",
					"value": "Update Device Status",
					"action": "Update Device Status",
					"description": "Updates the device status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus"
						}
					}
				},
				{
					"name": "Update Group",
					"value": "Update Group",
					"action": "Update Group",
					"description": "<p>Updates the specified group with the specified attributes.</p> <p>Calling this action requires developer credentials.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup"
						}
					}
				},
				{
					"name": "Update Identity Provider",
					"value": "Update Identity Provider",
					"action": "Update Identity Provider",
					"description": "Updates IdP information for a user pool.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider"
						}
					}
				},
				{
					"name": "Update Resource Server",
					"value": "Update Resource Server",
					"action": "Update Resource Server",
					"description": "<p>Updates the name and scopes of resource server. All other fields are read-only.</p> <important> <p>If you don't provide a value for an attribute, it is set to the default value.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer"
						}
					}
				},
				{
					"name": "Update User Attributes",
					"value": "Update User Attributes",
					"action": "Update User Attributes",
					"description": "<p>Allows a user to update a specific attribute (one at a time).</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes"
						}
					}
				},
				{
					"name": "Update User Pool",
					"value": "Update User Pool",
					"action": "Update User Pool",
					"description": "<p>Updates the specified user pool with the specified attributes. You can get a list of the current user pool settings using <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html\">DescribeUserPool</a>. If you don't provide a value for an attribute, it will be set to the default value. </p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href=\"https://console.aws.amazon.com/pinpoint/home/\">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html\">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-sms-userpool-settings.html\"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool"
						}
					}
				},
				{
					"name": "Update User Pool Client",
					"value": "Update User Pool Client",
					"action": "Update User Pool Client",
					"description": "<p>Updates the specified user pool app client with the specified attributes. You can get a list of the current user pool app client settings using <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPoolClient.html\">DescribeUserPoolClient</a>.</p> <important> <p>If you don't provide a value for an attribute, it will be set to the default value.</p> </important> <p>You can also use this operation to enable token revocation for user pool clients. For more information about revoking tokens, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html\">RevokeToken</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient"
						}
					}
				},
				{
					"name": "Update User Pool Domain",
					"value": "Update User Pool Domain",
					"action": "Update User Pool Domain",
					"description": "<p>Updates the Secure Sockets Layer (SSL) certificate for the custom domain for your user pool.</p> <p>You can use this operation to provide the Amazon Resource Name (ARN) of a new certificate to Amazon Cognito. You can't use it to change the domain for a user pool.</p> <p>A custom domain is used to host the Amazon Cognito hosted UI, which provides sign-up and sign-in pages for your application. When you set up a custom domain, you provide a certificate that you manage with Certificate Manager (ACM). When necessary, you can use this operation to change the certificate that you applied to your custom domain.</p> <p>Usually, this is unnecessary following routine certificate renewal with ACM. When you renew your existing certificate in ACM, the ARN for your certificate remains the same, and your custom domain uses the new certificate automatically.</p> <p>However, if you replace your existing certificate with a new one, ACM gives the new certificate a new ARN. To apply the new certificate to your custom domain, you must provide this ARN to Amazon Cognito.</p> <p>When you add your new certificate in ACM, you must choose US East (N. Virginia) as the Amazon Web Services Region.</p> <p>After you submit your request, Amazon Cognito requires up to 1 hour to distribute your new certificate to your custom domain.</p> <p>For more information about adding a custom domain to your user pool, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html\">Using Your Own Domain for the Hosted UI</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain"
						}
					}
				},
				{
					"name": "Verify Software Token",
					"value": "Verify Software Token",
					"action": "Verify Software Token",
					"description": "Use this API to register a user's entered time-based one-time password (TOTP) code and mark the user's software token MFA status as \"verified\" if successful. The request takes an access token or a session string, but not both.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken"
						}
					}
				},
				{
					"name": "Verify User Attribute",
					"value": "Verify User Attribute",
					"action": "Verify User Attribute",
					"description": "<p>Verifies the specified user attributes in the user pool.</p> <p> If your user pool requires verification before Amazon Cognito updates the attribute value, VerifyUserAttribute updates the affected attribute to its pending value. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserAttributeUpdateSettingsType.html\"> UserAttributeUpdateSettingsType</a>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Custom Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AddCustomAttributes",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Add Custom Attributes",
					"value": "AWSCognitoIdentityProviderService.AddCustomAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Custom Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to add custom attributes.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Custom Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Custom Attributes",
			"name": "CustomAttributes",
			"type": "json",
			"default": "[\n  {\n    \"AttributeDataType\": {},\n    \"DeveloperOnlyAttribute\": {},\n    \"Mutable\": {},\n    \"Required\": {},\n    \"NumberAttributeConstraints\": {},\n    \"StringAttributeConstraints\": {}\n  }\n]",
			"description": "An array of custom attributes, such as Mutable and Name.",
			"routing": {
				"send": {
					"property": "CustomAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Custom Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Custom Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminAddUserToGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Add User To Group",
					"value": "AWSCognitoIdentityProviderService.AdminAddUserToGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The username for the user.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The group name.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Add User To Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminConfirmSignUp",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Confirm Sign Up",
					"value": "AWSCognitoIdentityProviderService.AdminConfirmSignUp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for which you want to confirm user registration.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name for which you want to confirm user registration.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>If your user pool configuration includes triggers, the AdminConfirmSignUp API action invokes the Lambda function that is specified for the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. In this payload, the <code>clientMetadata</code> attribute provides the data that you assigned to the ClientMetadata parameter in your AdminConfirmSignUp request. In your function code in Lambda, you can process the ClientMetadata value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminCreateUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Create User",
					"value": "AWSCognitoIdentityProviderService.AdminCreateUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where the user will be created.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The username for the user. Must be unique within the user pool. Must be a UTF-8 string between 1 and 128 characters. After the user is created, the username can't be changed.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "User Attributes",
			"name": "UserAttributes",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>An array of name-value pairs that contain user attributes and attribute values to be set for the user to be created. You can create a user without specifying any attributes other than <code>Username</code>. However, any attributes that you specify as required (when creating a user pool or in the <b>Attributes</b> tab of the console) either you should supply (in your call to <code>AdminCreateUser</code>) or the user should supply (when they sign up in response to your welcome message).</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>To send a message inviting the user to sign up, you must specify the user's email address or phone number. You can do this in your call to AdminCreateUser or in the <b>Users</b> tab of the Amazon Cognito console for managing your user pools.</p> <p>In your call to <code>AdminCreateUser</code>, you can set the <code>email_verified</code> attribute to <code>True</code>, and you can set the <code>phone_number_verified</code> attribute to <code>True</code>. You can also do this by calling <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminUpdateUserAttributes.html\">AdminUpdateUserAttributes</a>.</p> <ul> <li> <p> <b>email</b>: The email address of the user to whom the message that contains the code and username will be sent. Required if the <code>email_verified</code> attribute is set to <code>True</code>, or if <code>\"EMAIL\"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> <li> <p> <b>phone_number</b>: The phone number of the user to whom the message that contains the code and username will be sent. Required if the <code>phone_number_verified</code> attribute is set to <code>True</code>, or if <code>\"SMS\"</code> is specified in the <code>DesiredDeliveryMediums</code> parameter.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "UserAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Validation Data",
			"name": "ValidationData",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>The user's validation data. This is an array of name-value pairs that contain user attributes and attribute values that you can use for custom validation, such as restricting the types of user accounts that can be registered. For example, you might choose to allow or disallow user sign-up based on the user's domain.</p> <p>To configure custom validation, you must create a Pre Sign-up Lambda trigger for the user pool as described in the Amazon Cognito Developer Guide. The Lambda trigger receives the validation data and uses it in the validation process.</p> <p>The user's validation data isn't persisted.</p>",
			"routing": {
				"send": {
					"property": "ValidationData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Temporary Password",
			"name": "TemporaryPassword",
			"type": "string",
			"default": "",
			"description": "<p>The user's temporary password. This password must conform to the password policy that you specified when you created the user pool.</p> <p>The temporary password is valid only once. To complete the Admin Create User flow, the user must enter the temporary password in the sign-in page, along with a new password to be used in all future sign-ins.</p> <p>This parameter isn't required. If you don't specify a value, Amazon Cognito generates one for you.</p> <p>The temporary password can only be used until the user account expiration limit that you specified when you created the user pool. To reset the account after that time limit, you must call <code>AdminCreateUser</code> again, specifying <code>\"RESEND\"</code> for the <code>MessageAction</code> parameter.</p>",
			"routing": {
				"send": {
					"property": "TemporaryPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Force Alias Creation",
			"name": "ForceAliasCreation",
			"type": "boolean",
			"default": true,
			"description": "<p>This parameter is used only if the <code>phone_number_verified</code> or <code>email_verified</code> attribute is set to <code>True</code>. Otherwise, it is ignored.</p> <p>If this parameter is set to <code>True</code> and the phone number or email address specified in the UserAttributes parameter already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user. The previous user will no longer be able to log in using that alias.</p> <p>If this parameter is set to <code>False</code>, the API throws an <code>AliasExistsException</code> error if the alias already exists. The default value is <code>False</code>.</p>",
			"routing": {
				"send": {
					"property": "ForceAliasCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Message Action",
			"name": "MessageAction",
			"type": "options",
			"default": "RESEND",
			"description": "Set to <code>RESEND</code> to resend the invitation message to a user that already exists and reset the expiration limit on the user's account. Set to <code>SUPPRESS</code> to suppress sending the message. You can specify only one value.",
			"options": [
				{
					"name": "RESEND",
					"value": "RESEND"
				},
				{
					"name": "SUPPRESS",
					"value": "SUPPRESS"
				}
			],
			"routing": {
				"send": {
					"property": "MessageAction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Desired Delivery Mediums",
			"name": "DesiredDeliveryMediums",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specify <code>\"EMAIL\"</code> if email will be used to send the welcome message. Specify <code>\"SMS\"</code> if the phone number will be used. The default value is <code>\"SMS\"</code>. You can specify more than one value.",
			"routing": {
				"send": {
					"property": "DesiredDeliveryMediums",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminCreateUser API action, Amazon Cognito invokes the function that is assigned to the <i>pre sign-up</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminCreateUser request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Create User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminDeleteUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Delete User",
					"value": "AWSCognitoIdentityProviderService.AdminDeleteUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to delete the user.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user you want to delete.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminDeleteUserAttributes",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Delete User Attributes",
					"value": "AWSCognitoIdentityProviderService.AdminDeleteUserAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to delete user attributes.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user from which you would like to delete attributes.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Attribute Names",
			"name": "UserAttributeNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>",
			"routing": {
				"send": {
					"property": "UserAttributeNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable Provider For User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminDisableProviderForUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Disable Provider For User",
					"value": "AWSCognitoIdentityProviderService.AdminDisableProviderForUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable Provider For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable Provider For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User",
			"name": "User",
			"type": "json",
			"default": "{\n  \"ProviderAttributeName\": {},\n  \"ProviderAttributeValue\": {}\n}",
			"description": "The user to be disabled.",
			"routing": {
				"send": {
					"property": "User",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable Provider For User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable Provider For User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminDisableUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Disable User",
					"value": "AWSCognitoIdentityProviderService.AdminDisableUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to disable the user.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user you want to disable.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Disable User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Enable User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminEnableUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Enable User",
					"value": "AWSCognitoIdentityProviderService.AdminEnableUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Enable User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to enable the user.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Enable User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user you want to enable.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Enable User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Enable User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminForgetDevice",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Forget Device",
					"value": "AWSCognitoIdentityProviderService.AdminForgetDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Forget Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminGetDevice",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Get Device",
					"value": "AWSCognitoIdentityProviderService.AdminGetDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminGetUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Get User",
					"value": "AWSCognitoIdentityProviderService.AdminGetUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to get information about the user.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user you want to retrieve.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminInitiateAuth",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Initiate Auth",
					"value": "AWSCognitoIdentityProviderService.AdminInitiateAuth"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Auth Flow",
			"name": "AuthFlow",
			"type": "options",
			"default": "USER_SRP_AUTH",
			"description": "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> will take in a valid refresh token and return new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> will take in <code>USERNAME</code> and <code>SRP_A</code> and return the Secure Remote Password (SRP) protocol variables to be used for next challenge execution.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code> will take in <code>USERNAME</code> and <code>PASSWORD</code> and return the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: Non-SRP authentication flow; you can pass in the USERNAME and PASSWORD directly if the flow is enabled for calling the app client.</p> </li> <li> <p> <code>ADMIN_USER_PASSWORD_AUTH</code>: Admin-based user password authentication. This replaces the <code>ADMIN_NO_SRP_AUTH</code> authentication flow. In this flow, Amazon Cognito receives the password in the request instead of using the SRP process to verify passwords.</p> </li> </ul>",
			"options": [
				{
					"name": "USER SRP AUTH",
					"value": "USER_SRP_AUTH"
				},
				{
					"name": "REFRESH TOKEN AUTH",
					"value": "REFRESH_TOKEN_AUTH"
				},
				{
					"name": "REFRESH TOKEN",
					"value": "REFRESH_TOKEN"
				},
				{
					"name": "CUSTOM AUTH",
					"value": "CUSTOM_AUTH"
				},
				{
					"name": "ADMIN NO SRP AUTH",
					"value": "ADMIN_NO_SRP_AUTH"
				},
				{
					"name": "USER PASSWORD AUTH",
					"value": "USER_PASSWORD_AUTH"
				},
				{
					"name": "ADMIN USER PASSWORD AUTH",
					"value": "ADMIN_USER_PASSWORD_AUTH"
				}
			],
			"routing": {
				"send": {
					"property": "AuthFlow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Auth Parameters",
			"name": "AuthParameters",
			"type": "json",
			"default": "{}",
			"description": "<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you're invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>ADMIN_NO_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>PASSWORD</code> (required), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AuthParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminInitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminInitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the AdminInitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminInitiateAuth</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Context Data",
			"name": "ContextData",
			"type": "json",
			"default": "{\n  \"ServerName\": {},\n  \"ServerPath\": {},\n  \"HttpHeaders\": {},\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "ContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminLinkProviderForUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Link Provider For User",
					"value": "AWSCognitoIdentityProviderService.AdminLinkProviderForUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination User",
			"name": "DestinationUser",
			"type": "json",
			"default": "{\n  \"ProviderAttributeName\": {},\n  \"ProviderAttributeValue\": {}\n}",
			"description": "<p>The existing user in the user pool that you want to assign to the external IdP user account. This user can be a native (Username + Password) Amazon Cognito user pools user or a federated user (for example, a SAML or Facebook user). If the user doesn't exist, Amazon Cognito generates an exception. Amazon Cognito returns this user when the new user (with the linked IdP attribute) signs in.</p> <p>For a native username + password user, the <code>ProviderAttributeValue</code> for the <code>DestinationUser</code> should be the username in the user pool. For a federated user, it should be the provider-specific <code>user_id</code>.</p> <p>The <code>ProviderAttributeName</code> of the <code>DestinationUser</code> is ignored.</p> <p>The <code>ProviderName</code> should be set to <code>Cognito</code> for users in Cognito user pools.</p> <important> <p>All attributes in the DestinationUser profile must be mutable. If you have assigned the user any immutable custom attributes, the operation won't succeed.</p> </important>",
			"routing": {
				"send": {
					"property": "DestinationUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source User",
			"name": "SourceUser",
			"type": "json",
			"default": "{\n  \"ProviderAttributeName\": {},\n  \"ProviderAttributeValue\": {}\n}",
			"description": "<p>An external IdP account for a user who doesn't exist yet in the user pool. This user must be a federated user (for example, a SAML or Facebook user), not another native user.</p> <p>If the <code>SourceUser</code> is using a federated social IdP, such as Facebook, Google, or Login with Amazon, you must set the <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>. For social IdPs, the <code>ProviderName</code> will be <code>Facebook</code>, <code>Google</code>, or <code>LoginWithAmazon</code>, and Amazon Cognito will automatically parse the Facebook, Google, and Login with Amazon tokens for <code>id</code>, <code>sub</code>, and <code>user_id</code>, respectively. The <code>ProviderAttributeValue</code> for the user must be the same value as the <code>id</code>, <code>sub</code>, or <code>user_id</code> value found in the social IdP token.</p> <p/> <p>For SAML, the <code>ProviderAttributeName</code> can be any value that matches a claim in the SAML assertion. If you want to link SAML users based on the subject of the SAML assertion, you should map the subject to a claim through the SAML IdP and submit that claim name as the <code>ProviderAttributeName</code>. If you set <code>ProviderAttributeName</code> to <code>Cognito_Subject</code>, Amazon Cognito will automatically parse the default unique identifier found in the subject from the SAML token.</p>",
			"routing": {
				"send": {
					"property": "SourceUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Link Provider For User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminListDevices",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin List Devices",
					"value": "AWSCognitoIdentityProviderService.AdminListDevices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The limit of the devices request.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"displayName": "Pagination Token",
			"name": "PaginationToken",
			"type": "string",
			"default": "",
			"description": "The pagination token.",
			"routing": {
				"send": {
					"property": "PaginationToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminListGroupsForUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin List Groups For User",
					"value": "AWSCognitoIdentityProviderService.AdminListGroupsForUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The username for the user.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The limit of the request to list groups.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List Groups For User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminListUserAuthEvents",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin List User Auth Events",
					"value": "AWSCognitoIdentityProviderService.AdminListUserAuthEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user pool username or an alias.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of authentication events to return. Returns 60 events if you set <code>MaxResults</code> to 0, or if you don't include a <code>MaxResults</code> parameter.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin List User Auth Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Remove User From Group",
					"value": "AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The username for the user.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The group name.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Remove User From Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminResetUserPassword",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Reset User Password",
					"value": "AWSCognitoIdentityProviderService.AdminResetUserPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to reset the user's password.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user whose password you want to reset.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminResetUserPassword API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminResetUserPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs. </p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Reset User Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Respond To Auth Challenge",
					"value": "AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Challenge Name",
			"name": "ChallengeName",
			"type": "options",
			"default": "SMS_MFA",
			"description": "The challenge name. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminInitiateAuth.html\">AdminInitiateAuth</a>.",
			"options": [
				{
					"name": "SMS MFA",
					"value": "SMS_MFA"
				},
				{
					"name": "SOFTWARE TOKEN MFA",
					"value": "SOFTWARE_TOKEN_MFA"
				},
				{
					"name": "SELECT MFA TYPE",
					"value": "SELECT_MFA_TYPE"
				},
				{
					"name": "MFA SETUP",
					"value": "MFA_SETUP"
				},
				{
					"name": "PASSWORD VERIFIER",
					"value": "PASSWORD_VERIFIER"
				},
				{
					"name": "CUSTOM CHALLENGE",
					"value": "CUSTOM_CHALLENGE"
				},
				{
					"name": "DEVICE SRP AUTH",
					"value": "DEVICE_SRP_AUTH"
				},
				{
					"name": "DEVICE PASSWORD VERIFIER",
					"value": "DEVICE_PASSWORD_VERIFIER"
				},
				{
					"name": "ADMIN NO SRP AUTH",
					"value": "ADMIN_NO_SRP_AUTH"
				},
				{
					"name": "NEW PASSWORD REQUIRED",
					"value": "NEW_PASSWORD_REQUIRED"
				}
			],
			"routing": {
				"send": {
					"property": "ChallengeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Challenge Responses",
			"name": "ChallengeResponses",
			"type": "json",
			"default": "{}",
			"description": "<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret).</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when signing in with a remembered device.</p> </note> </li> <li> <p> <code>ADMIN_NO_SRP_AUTH</code>: <code>PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). </p> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>AdminInitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren't required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>AdminRespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>AdminUpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul> <p>The value of the <code>USERNAME</code> attribute must be the user's actual username, not an alias (such as an email address or phone number). To make this simpler, the <code>AdminInitiateAuth</code> response includes the actual username value in the <code>USERNAMEUSER_ID_FOR_SRP</code> attribute. This happens even if you specified an alias in your call to <code>AdminInitiateAuth</code>.</p>",
			"routing": {
				"send": {
					"property": "ChallengeResponses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "Session",
			"type": "string",
			"default": "",
			"description": "The session that should be passed both ways in challenge-response calls to the service. If an <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, it returns a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.",
			"routing": {
				"send": {
					"property": "Session",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The analytics metadata for collecting Amazon Pinpoint metrics for <code>AdminRespondToAuthChallenge</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Context Data",
			"name": "ContextData",
			"type": "json",
			"default": "{\n  \"ServerName\": {},\n  \"ServerPath\": {},\n  \"HttpHeaders\": {},\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "ContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminRespondToAuthChallenge API action, Amazon Cognito invokes any functions that you have assigned to the following triggers: </p> <ul> <li> <p>pre sign-up</p> </li> <li> <p>custom message</p> </li> <li> <p>post authentication</p> </li> <li> <p>user migration</p> </li> <li> <p>pre token generation</p> </li> <li> <p>define auth challenge</p> </li> <li> <p>create auth challenge</p> </li> <li> <p>verify auth challenge response</p> </li> </ul> <p>When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute that provides the data that you assigned to the ClientMetadata parameter in your AdminRespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminSetUserMFAPreference",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Set User MFA Preference",
					"value": "AWSCognitoIdentityProviderService.AdminSetUserMFAPreference"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "SMS Mfa Settings",
			"name": "SMSMfaSettings",
			"type": "json",
			"default": "{\n  \"PreferredMfa\": {}\n}",
			"description": "The SMS text message MFA settings.",
			"routing": {
				"send": {
					"property": "SMSMfaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "Software Token Mfa Settings",
			"name": "SoftwareTokenMfaSettings",
			"type": "json",
			"default": "{\n  \"PreferredMfa\": {}\n}",
			"description": "The time-based one-time password software token MFA settings.",
			"routing": {
				"send": {
					"property": "SoftwareTokenMfaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user pool username or alias.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminSetUserPassword",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Set User Password",
					"value": "AWSCognitoIdentityProviderService.AdminSetUserPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to set the user's password.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user whose password you want to set.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password for the user.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"displayName": "Permanent",
			"name": "Permanent",
			"type": "boolean",
			"default": true,
			"description": " <code>True</code> if the password is permanent, <code>False</code> if it is temporary.",
			"routing": {
				"send": {
					"property": "Permanent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminSetUserSettings",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Set User Settings",
					"value": "AWSCognitoIdentityProviderService.AdminSetUserSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the user pool that contains the user whose options you're setting.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user whose options you're setting.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "MFA Options",
			"name": "MFAOptions",
			"type": "json",
			"default": "[\n  {\n    \"AttributeName\": {}\n  }\n]",
			"description": "You can use this parameter only to set an SMS configuration that uses SMS for delivery.",
			"routing": {
				"send": {
					"property": "MFAOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Update Auth Event Feedback",
					"value": "AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user pool username.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "EventId",
			"type": "string",
			"default": "",
			"description": "The authentication event ID.",
			"routing": {
				"send": {
					"property": "EventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Feedback Value",
			"name": "FeedbackValue",
			"type": "options",
			"default": "Valid",
			"description": "The authentication event feedback value.",
			"options": [
				{
					"name": "Valid",
					"value": "Valid"
				},
				{
					"name": "Invalid",
					"value": "Invalid"
				}
			],
			"routing": {
				"send": {
					"property": "FeedbackValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Update Device Status",
					"value": "AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "Device Remembered Status",
			"name": "DeviceRememberedStatus",
			"type": "options",
			"default": "remembered",
			"description": "The status indicating whether a device has been remembered or not.",
			"options": [
				{
					"name": "Remembered",
					"value": "remembered"
				},
				{
					"name": "Not Remembered",
					"value": "not_remembered"
				}
			],
			"routing": {
				"send": {
					"property": "DeviceRememberedStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminUpdateUserAttributes",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin Update User Attributes",
					"value": "AWSCognitoIdentityProviderService.AdminUpdateUserAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to update user attributes.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user for whom you want to update user attributes.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Attributes",
			"name": "UserAttributes",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If your user pool requires verification before Amazon Cognito updates an attribute value that you specify in this request, Amazon Cognito doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p> <p>To update the value of an attribute that requires verification in the same API request, include the <code>email_verified</code> or <code>phone_number_verified</code> attribute, with a value of <code>true</code>. If you set the <code>email_verified</code> or <code>phone_number_verified</code> value for an <code>email</code> or <code>phone_number</code> attribute that requires verification to <code>true</code>, Amazon Cognito doesn’t send a verification message to your user.</p>",
			"routing": {
				"send": {
					"property": "UserAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the AdminUpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your AdminUpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin User Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AdminUserGlobalSignOut",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Admin User Global Sign Out",
					"value": "AWSCognitoIdentityProviderService.AdminUserGlobalSignOut"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin User Global Sign Out"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin User Global Sign Out"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin User Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Admin User Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Software Token"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.AssociateSoftwareToken",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Associate Software Token",
					"value": "AWSCognitoIdentityProviderService.AssociateSoftwareToken"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Software Token"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose software token you want to generate.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Software Token"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "Session",
			"type": "string",
			"default": "",
			"description": "The session that should be passed both ways in challenge-response calls to the service. This allows authentication of the user as part of the MFA setup process.",
			"routing": {
				"send": {
					"property": "Session",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Software Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Software Token"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ChangePassword",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Change Password",
					"value": "AWSCognitoIdentityProviderService.ChangePassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Previous Password",
			"name": "PreviousPassword",
			"type": "string",
			"default": "",
			"description": "The old password.",
			"routing": {
				"send": {
					"property": "PreviousPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Proposed Password",
			"name": "ProposedPassword",
			"type": "string",
			"default": "",
			"description": "The new password.",
			"routing": {
				"send": {
					"property": "ProposedPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose password you want to change.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ConfirmDevice",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Confirm Device",
					"value": "AWSCognitoIdentityProviderService.ConfirmDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose device you want to confirm.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"displayName": "Device Secret Verifier Config",
			"name": "DeviceSecretVerifierConfig",
			"type": "json",
			"default": "{\n  \"Salt\": {}\n}",
			"description": "The configuration of the device secret verifier.",
			"routing": {
				"send": {
					"property": "DeviceSecretVerifierConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"displayName": "Device Name",
			"name": "DeviceName",
			"type": "string",
			"default": "",
			"description": "The device name.",
			"routing": {
				"send": {
					"property": "DeviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ConfirmForgotPassword",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Confirm Forgot Password",
					"value": "AWSCognitoIdentityProviderService.ConfirmForgotPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID of the app associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Secret Hash",
			"name": "SecretHash",
			"type": "string",
			"default": "",
			"description": "A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.",
			"routing": {
				"send": {
					"property": "SecretHash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user for whom you want to enter a code to retrieve a forgotten password.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Confirmation Code",
			"name": "ConfirmationCode",
			"type": "string",
			"default": "",
			"description": "The confirmation code from your user's request to reset their password. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ForgotPassword.html\">ForgotPassword</a>.",
			"routing": {
				"send": {
					"property": "ConfirmationCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The new password that your user wants to set.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmForgotPassword</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmForgotPassword API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ConfirmSignUp",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Confirm Sign Up",
					"value": "AWSCognitoIdentityProviderService.ConfirmSignUp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the app client associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Secret Hash",
			"name": "SecretHash",
			"type": "string",
			"default": "",
			"description": "A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.",
			"routing": {
				"send": {
					"property": "SecretHash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user whose registration you want to confirm.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Confirmation Code",
			"name": "ConfirmationCode",
			"type": "string",
			"default": "",
			"description": "The confirmation code sent by a user's request to confirm registration.",
			"routing": {
				"send": {
					"property": "ConfirmationCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Force Alias Creation",
			"name": "ForceAliasCreation",
			"type": "boolean",
			"default": true,
			"description": "Boolean to be specified to force user confirmation irrespective of existing alias. By default set to <code>False</code>. If this parameter is set to <code>True</code> and the phone number/email used for sign up confirmation already exists as an alias with a different user, the API call will migrate the alias from the previous user to the newly created user being confirmed. If set to <code>False</code>, the API will throw an <b>AliasExistsException</b> error.",
			"routing": {
				"send": {
					"property": "ForceAliasCreation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata for collecting metrics for <code>ConfirmSignUp</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ConfirmSignUp API action, Amazon Cognito invokes the function that is assigned to the <i>post confirmation</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ConfirmSignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Confirm Sign Up"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create Group",
					"value": "AWSCognitoIdentityProviderService.CreateGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group. Must be unique.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A string containing the description of the group.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The role Amazon Resource Name (ARN) for the group.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Precedence",
			"name": "Precedence",
			"type": "number",
			"default": 0,
			"description": "<p>A non-negative integer value that specifies the precedence of this group relative to the other groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups with lower <code>Precedence</code> values take precedence over groups with higher or null <code>Precedence</code> values. If a user belongs to two or more groups, it is the group with the lowest precedence value whose role ARN is given in the user's tokens for the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims.</p> <p>Two groups can have the same <code>Precedence</code> value. If this happens, neither group takes precedence over the other. If two groups with the same <code>Precedence</code> have the same role ARN, that role is used in the <code>cognito:preferred_role</code> claim in tokens for users in each group. If the two groups have different role ARNs, the <code>cognito:preferred_role</code> claim isn't set in users' tokens.</p> <p>The default <code>Precedence</code> value is null. The maximum <code>Precedence</code> value is <code>2^31-1</code>.</p>",
			"routing": {
				"send": {
					"property": "Precedence",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateIdentityProvider",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create Identity Provider",
					"value": "AWSCognitoIdentityProviderService.CreateIdentityProvider"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The IdP name.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Type",
			"name": "ProviderType",
			"type": "options",
			"default": "SAML",
			"description": "The IdP type.",
			"options": [
				{
					"name": "SAML",
					"value": "SAML"
				},
				{
					"name": "Facebook",
					"value": "Facebook"
				},
				{
					"name": "Google",
					"value": "Google"
				},
				{
					"name": "Login With Amazon",
					"value": "LoginWithAmazon"
				},
				{
					"name": "Sign In With Apple",
					"value": "SignInWithApple"
				},
				{
					"name": "OIDC",
					"value": "OIDC"
				}
			],
			"routing": {
				"send": {
					"property": "ProviderType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Details",
			"name": "ProviderDetails",
			"type": "json",
			"default": "{}",
			"description": "<p>The IdP details. The following list describes the provider detail keys for each IdP type.</p> <ul> <li> <p>For Google and Login with Amazon:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For Facebook:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>api_version</p> </li> </ul> </li> <li> <p>For Sign in with Apple:</p> <ul> <li> <p>client_id</p> </li> <li> <p>team_id</p> </li> <li> <p>key_id</p> </li> <li> <p>private_key</p> </li> <li> <p>authorize_scopes</p> </li> </ul> </li> <li> <p>For OpenID Connect (OIDC) providers:</p> <ul> <li> <p>client_id</p> </li> <li> <p>client_secret</p> </li> <li> <p>attributes_request_method</p> </li> <li> <p>oidc_issuer</p> </li> <li> <p>authorize_scopes</p> </li> <li> <p>The following keys are only present if Amazon Cognito didn't discover them at the <code>oidc_issuer</code> URL.</p> <ul> <li> <p>authorize_url </p> </li> <li> <p>token_url </p> </li> <li> <p>attributes_url </p> </li> <li> <p>jwks_uri </p> </li> </ul> </li> <li> <p>Amazon Cognito sets the value of the following keys automatically. They are read-only.</p> <ul> <li> <p>attributes_url_add_attributes </p> </li> </ul> </li> </ul> </li> <li> <p>For SAML providers:</p> <ul> <li> <p>MetadataFile or MetadataURL</p> </li> <li> <p>IDPSignout <i>optional</i> </p> </li> </ul> </li> </ul>",
			"routing": {
				"send": {
					"property": "ProviderDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Attribute Mapping",
			"name": "AttributeMapping",
			"type": "json",
			"default": "{}",
			"description": "A mapping of IdP attributes to standard and custom user pool attributes.",
			"routing": {
				"send": {
					"property": "AttributeMapping",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Idp Identifiers",
			"name": "IdpIdentifiers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of IdP identifiers.",
			"routing": {
				"send": {
					"property": "IdpIdentifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateResourceServer",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create Resource Server",
					"value": "AWSCognitoIdentityProviderService.CreateResourceServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identifier",
			"name": "Identifier",
			"type": "string",
			"default": "",
			"description": "A unique resource server identifier for the resource server. This could be an HTTPS endpoint where the resource server is located, such as <code>https://my-weather-api.example.com</code>.",
			"routing": {
				"send": {
					"property": "Identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A friendly name for the resource server.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Scopes",
			"name": "Scopes",
			"type": "json",
			"default": "[\n  {\n    \"ScopeDescription\": {}\n  }\n]",
			"description": "A list of scopes. Each scope is a key-value map with the keys <code>name</code> and <code>description</code>.",
			"routing": {
				"send": {
					"property": "Scopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateUserImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create User Import Job",
					"value": "AWSCognitoIdentityProviderService.CreateUserImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The job name for the user import job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are being imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cloud Watch Logs Role Arn",
			"name": "CloudWatchLogsRoleArn",
			"type": "string",
			"default": "",
			"description": "The role ARN for the Amazon CloudWatch Logs Logging role for the user import job.",
			"routing": {
				"send": {
					"property": "CloudWatchLogsRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateUserPool",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create User Pool",
					"value": "AWSCognitoIdentityProviderService.CreateUserPool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pool Name",
			"name": "PoolName",
			"type": "string",
			"default": "",
			"description": "A string used to name the user pool.",
			"routing": {
				"send": {
					"property": "PoolName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Policies",
			"name": "Policies",
			"type": "json",
			"default": "{\n  \"PasswordPolicy\": {\n    \"MinimumLength\": {},\n    \"RequireUppercase\": {},\n    \"RequireLowercase\": {},\n    \"RequireNumbers\": {},\n    \"RequireSymbols\": {},\n    \"TemporaryPasswordValidityDays\": {}\n  }\n}",
			"description": "The policies associated with the new user pool.",
			"routing": {
				"send": {
					"property": "Policies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"type": "options",
			"default": "ACTIVE",
			"description": "<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "DeletionProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Lambda Config",
			"name": "LambdaConfig",
			"type": "json",
			"default": "{\n  \"CustomMessage\": {},\n  \"PostConfirmation\": {},\n  \"PreAuthentication\": {},\n  \"PostAuthentication\": {},\n  \"DefineAuthChallenge\": {},\n  \"CreateAuthChallenge\": {},\n  \"VerifyAuthChallengeResponse\": {},\n  \"PreTokenGeneration\": {},\n  \"UserMigration\": {},\n  \"CustomSMSSender\": {},\n  \"CustomEmailSender\": {},\n  \"KMSKeyID\": {}\n}",
			"description": "<p>The Lambda trigger configuration information for the new user pool.</p> <note> <p>In a push model, event sources (such as Amazon S3 and custom applications) need permission to invoke a function. So you must make an extra call to add permission for these event sources to invoke your Lambda function.</p> <p/> <p>For more information on using the Lambda API to add permission, see<a href=\"https://docs.aws.amazon.com/lambda/latest/dg/API_AddPermission.html\"> AddPermission </a>. </p> <p>For adding permission using the CLI, see<a href=\"https://docs.aws.amazon.com/cli/latest/reference/lambda/add-permission.html\"> add-permission </a>.</p> </note>",
			"routing": {
				"send": {
					"property": "LambdaConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Auto Verified Attributes",
			"name": "AutoVerifiedAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The attributes to be auto-verified. Possible values: <b>email</b>, <b>phone_number</b>.",
			"routing": {
				"send": {
					"property": "AutoVerifiedAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Alias Attributes",
			"name": "AliasAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Attributes supported as an alias for this user pool. Possible values: <b>phone_number</b>, <b>email</b>, or <b>preferred_username</b>.",
			"routing": {
				"send": {
					"property": "AliasAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Username Attributes",
			"name": "UsernameAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specifies whether a user can use an email address or phone number as a username when they sign up.",
			"routing": {
				"send": {
					"property": "UsernameAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Verification Message",
			"name": "SmsVerificationMessage",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "SmsVerificationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Verification Message",
			"name": "EmailVerificationMessage",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "EmailVerificationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Verification Subject",
			"name": "EmailVerificationSubject",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "EmailVerificationSubject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Verification Message Template",
			"name": "VerificationMessageTemplate",
			"type": "json",
			"default": "{\n  \"EmailMessage\": {},\n  \"EmailSubject\": {},\n  \"EmailMessageByLink\": {},\n  \"EmailSubjectByLink\": {},\n  \"DefaultEmailOption\": {}\n}",
			"description": "The template for the verification message that the user sees when the app requests permission to access the user's information.",
			"routing": {
				"send": {
					"property": "VerificationMessageTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Authentication Message",
			"name": "SmsAuthenticationMessage",
			"type": "string",
			"default": "",
			"description": "A string representing the SMS authentication message.",
			"routing": {
				"send": {
					"property": "SmsAuthenticationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Mfa Configuration",
			"name": "MfaConfiguration",
			"type": "options",
			"default": "OFF",
			"description": "Specifies MFA configuration details.",
			"options": [
				{
					"name": "OFF",
					"value": "OFF"
				},
				{
					"name": "ON",
					"value": "ON"
				},
				{
					"name": "OPTIONAL",
					"value": "OPTIONAL"
				}
			],
			"routing": {
				"send": {
					"property": "MfaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Attribute Update Settings",
			"name": "UserAttributeUpdateSettings",
			"type": "json",
			"default": "{\n  \"AttributesRequireVerificationBeforeUpdate\": [\n    null\n  ]\n}",
			"description": "The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users' email address and phone number attributes. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates\"> Verifying updates to email addresses and phone numbers</a>.",
			"routing": {
				"send": {
					"property": "UserAttributeUpdateSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Device Configuration",
			"name": "DeviceConfiguration",
			"type": "json",
			"default": "{\n  \"DeviceOnlyRememberedOnUserPrompt\": {}\n}",
			"description": "<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>",
			"routing": {
				"send": {
					"property": "DeviceConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Configuration",
			"name": "EmailConfiguration",
			"type": "json",
			"default": "{\n  \"ReplyToEmailAddress\": {},\n  \"EmailSendingAccount\": {},\n  \"From\": {},\n  \"ConfigurationSet\": {}\n}",
			"description": "The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for messages from your user pool.",
			"routing": {
				"send": {
					"property": "EmailConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Configuration",
			"name": "SmsConfiguration",
			"type": "json",
			"default": "{\n  \"ExternalId\": {},\n  \"SnsRegion\": {}\n}",
			"description": "The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "SmsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Pool Tags",
			"name": "UserPoolTags",
			"type": "json",
			"default": "{}",
			"description": "The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.",
			"routing": {
				"send": {
					"property": "UserPoolTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Admin Create User Config",
			"name": "AdminCreateUserConfig",
			"type": "json",
			"default": "{\n  \"UnusedAccountValidityDays\": {},\n  \"InviteMessageTemplate\": {}\n}",
			"description": "The configuration for <code>AdminCreateUser</code> requests.",
			"routing": {
				"send": {
					"property": "AdminCreateUserConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Schema",
			"name": "Schema",
			"type": "json",
			"default": "[\n  {\n    \"AttributeDataType\": {},\n    \"DeveloperOnlyAttribute\": {},\n    \"Mutable\": {},\n    \"Required\": {},\n    \"NumberAttributeConstraints\": {},\n    \"StringAttributeConstraints\": {}\n  }\n]",
			"description": "An array of schema attributes for the new user pool. These attributes can be standard or custom attributes.",
			"routing": {
				"send": {
					"property": "Schema",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Pool Add Ons",
			"name": "UserPoolAddOns",
			"type": "json",
			"default": "{}",
			"description": "Enables advanced security risk detection. Set the key <code>AdvancedSecurityMode</code> to the value \"AUDIT\".",
			"routing": {
				"send": {
					"property": "UserPoolAddOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Username Configuration",
			"name": "UsernameConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Case sensitivity on the username input for the selected sign-in option. For example, when case sensitivity is set to <code>False</code>, users can sign in using either \"username\" or \"Username\". This configuration is immutable once it has been set. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UsernameConfigurationType.html\">UsernameConfigurationType</a>.",
			"routing": {
				"send": {
					"property": "UsernameConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Account Recovery Setting",
			"name": "AccountRecoverySetting",
			"type": "json",
			"default": "{\n  \"RecoveryMechanisms\": [\n    {\n      \"Priority\": {},\n      \"Name\": {}\n    }\n  ]\n}",
			"description": "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
			"routing": {
				"send": {
					"property": "AccountRecoverySetting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateUserPoolClient",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create User Pool Client",
					"value": "AWSCognitoIdentityProviderService.CreateUserPoolClient"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to create a user pool client.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Name",
			"name": "ClientName",
			"type": "string",
			"default": "",
			"description": "The client name for the user pool client you would like to create.",
			"routing": {
				"send": {
					"property": "ClientName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Generate Secret",
			"name": "GenerateSecret",
			"type": "boolean",
			"default": true,
			"description": "Boolean to specify whether you want to generate a secret for the user pool client being created.",
			"routing": {
				"send": {
					"property": "GenerateSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Refresh Token Validity",
			"name": "RefreshTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
			"routing": {
				"send": {
					"property": "RefreshTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Access Token Validity",
			"name": "AccessTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
			"routing": {
				"send": {
					"property": "AccessTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "ID Token Validity",
			"name": "IdTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
			"routing": {
				"send": {
					"property": "IdTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Token Validity Units",
			"name": "TokenValidityUnits",
			"type": "json",
			"default": "{\n  \"IdToken\": {},\n  \"RefreshToken\": {}\n}",
			"description": "The units in which the validity times are represented. The default unit for RefreshToken is days, and default for ID and access tokens are hours.",
			"routing": {
				"send": {
					"property": "TokenValidityUnits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Read Attributes",
			"name": "ReadAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The read attributes.",
			"routing": {
				"send": {
					"property": "ReadAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Write Attributes",
			"name": "WriteAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The user pool attributes that the app client can write to.</p> <p>If your app client allows users to sign in through an IdP, this array must include all attributes that you have mapped to IdP attributes. Amazon Cognito updates mapped attributes when users sign in to your application through an IdP. If your app client does not have write access to a mapped attribute, Amazon Cognito throws an error when it tries to update the attribute. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-specifying-attribute-mapping.html\">Specifying IdP Attribute Mappings for Your user pool</a>.</p>",
			"routing": {
				"send": {
					"property": "WriteAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Explicit Auth Flows",
			"name": "ExplicitAuthFlows",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
			"routing": {
				"send": {
					"property": "ExplicitAuthFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Supported Identity Providers",
			"name": "SupportedIdentityProviders",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of provider names for the identity providers (IdPs) that are supported on this client. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, and <code>LoginWithAmazon</code>. You can also specify the names that you configured for the SAML and OIDC IdPs in your user pool, for example <code>MySAMLIdP</code> or <code>MyOIDCIdP</code>.",
			"routing": {
				"send": {
					"property": "SupportedIdentityProviders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Callback UR Ls",
			"name": "CallbackURLs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href=\"https://tools.ietf.org/html/rfc6749#section-3.1.2\">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>",
			"routing": {
				"send": {
					"property": "CallbackURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Logout UR Ls",
			"name": "LogoutURLs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of allowed logout URLs for the IdPs.",
			"routing": {
				"send": {
					"property": "LogoutURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Default Redirect URI",
			"name": "DefaultRedirectURI",
			"type": "string",
			"default": "",
			"description": "<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href=\"https://tools.ietf.org/html/rfc6749#section-3.1.2\">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as myapp://example are also supported.</p>",
			"routing": {
				"send": {
					"property": "DefaultRedirectURI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Flows",
			"name": "AllowedOAuthFlows",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "AllowedOAuthFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Scopes",
			"name": "AllowedOAuthScopes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.",
			"routing": {
				"send": {
					"property": "AllowedOAuthScopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Flows User Pool Client",
			"name": "AllowedOAuthFlowsUserPoolClient",
			"type": "boolean",
			"default": true,
			"description": "Set to true if the client is allowed to follow the OAuth protocol when interacting with Amazon Cognito user pools.",
			"routing": {
				"send": {
					"property": "AllowedOAuthFlowsUserPoolClient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Analytics Configuration",
			"name": "AnalyticsConfiguration",
			"type": "json",
			"default": "{\n  \"ApplicationArn\": {},\n  \"RoleArn\": {},\n  \"ExternalId\": {},\n  \"UserDataShared\": {}\n}",
			"description": "<p>The user pool analytics configuration for collecting metrics and sending them to your Amazon Pinpoint campaign.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in Amazon Web Services Region us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
			"routing": {
				"send": {
					"property": "AnalyticsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Prevent User Existence Errors",
			"name": "PreventUserExistenceErrors",
			"type": "options",
			"default": "LEGACY",
			"description": "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
			"options": [
				{
					"name": "LEGACY",
					"value": "LEGACY"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "PreventUserExistenceErrors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Enable Token Revocation",
			"name": "EnableTokenRevocation",
			"type": "boolean",
			"default": true,
			"description": "<p>Activates or deactivates token revocation. For more information about revoking tokens, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html\">RevokeToken</a>.</p> <p>If you don't include this parameter, token revocation is automatically activated for the new user pool client.</p>",
			"routing": {
				"send": {
					"property": "EnableTokenRevocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Enable Propagate Additional User Context Data",
			"name": "EnablePropagateAdditionalUserContextData",
			"type": "boolean",
			"default": true,
			"description": "Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html\"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can't send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.",
			"routing": {
				"send": {
					"property": "EnablePropagateAdditionalUserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Auth Session Validity",
			"name": "AuthSessionValidity",
			"type": "number",
			"default": 0,
			"description": "Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.",
			"routing": {
				"send": {
					"property": "AuthSessionValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.CreateUserPoolDomain",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Create User Pool Domain",
					"value": "AWSCognitoIdentityProviderService.CreateUserPoolDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "Domain",
			"type": "string",
			"default": "",
			"description": "The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.",
			"routing": {
				"send": {
					"property": "Domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "Custom Domain Config",
			"name": "CustomDomainConfig",
			"type": "json",
			"default": "{}",
			"description": "<p>The configuration for a custom domain that hosts the sign-up and sign-in webpages for your application.</p> <p>Provide this parameter only if you want to use a custom domain for your user pool. Otherwise, you can exclude this parameter and use the Amazon Cognito hosted domain instead.</p> <p>For more information about the hosted domain and custom domains, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html\">Configuring a User Pool Domain</a>.</p>",
			"routing": {
				"send": {
					"property": "CustomDomainConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete Group",
					"value": "AWSCognitoIdentityProviderService.DeleteGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteIdentityProvider",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete Identity Provider",
					"value": "AWSCognitoIdentityProviderService.DeleteIdentityProvider"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The IdP name.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteResourceServer",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete Resource Server",
					"value": "AWSCognitoIdentityProviderService.DeleteResourceServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that hosts the resource server.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identifier",
			"name": "Identifier",
			"type": "string",
			"default": "",
			"description": "The identifier for the resource server.",
			"routing": {
				"send": {
					"property": "Identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete User",
					"value": "AWSCognitoIdentityProviderService.DeleteUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose user profile you want to delete.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteUserAttributes",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete User Attributes",
					"value": "AWSCognitoIdentityProviderService.DeleteUserAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Attribute Names",
			"name": "UserAttributeNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings representing the user attribute names you want to delete.</p> <p>For custom attributes, you must prependattach the <code>custom:</code> prefix to the front of the attribute name.</p>",
			"routing": {
				"send": {
					"property": "UserAttributeNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose attributes you want to delete.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteUserPool",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete User Pool",
					"value": "AWSCognitoIdentityProviderService.DeleteUserPool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool you want to delete.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteUserPoolClient",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete User Pool Client",
					"value": "AWSCognitoIdentityProviderService.DeleteUserPoolClient"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to delete the client.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID of the app associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DeleteUserPoolDomain",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Delete User Pool Domain",
					"value": "AWSCognitoIdentityProviderService.DeleteUserPoolDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "Domain",
			"type": "string",
			"default": "",
			"description": "The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.",
			"routing": {
				"send": {
					"property": "Domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeIdentityProvider",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe Identity Provider",
					"value": "AWSCognitoIdentityProviderService.DescribeIdentityProvider"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The IdP name.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeResourceServer",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe Resource Server",
					"value": "AWSCognitoIdentityProviderService.DescribeResourceServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that hosts the resource server.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identifier",
			"name": "Identifier",
			"type": "string",
			"default": "",
			"description": "The identifier for the resource server",
			"routing": {
				"send": {
					"property": "Identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeRiskConfiguration",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe Risk Configuration",
					"value": "AWSCognitoIdentityProviderService.DescribeRiskConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Risk Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeUserImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe User Import Job",
					"value": "AWSCognitoIdentityProviderService.DescribeUserImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are being imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The job ID for the user import job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeUserPool",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe User Pool",
					"value": "AWSCognitoIdentityProviderService.DescribeUserPool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool you want to describe.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeUserPoolClient",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe User Pool Client",
					"value": "AWSCognitoIdentityProviderService.DescribeUserPoolClient"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool you want to describe.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID of the app associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.DescribeUserPoolDomain",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Describe User Pool Domain",
					"value": "AWSCognitoIdentityProviderService.DescribeUserPoolDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "Domain",
			"type": "string",
			"default": "",
			"description": "The domain string. For custom domains, this is the fully-qualified domain name, such as <code>auth.example.com</code>. For Amazon Cognito prefix domains, this is the prefix alone, such as <code>auth</code>.",
			"routing": {
				"send": {
					"property": "Domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forget Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ForgetDevice",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Forget Device",
					"value": "AWSCognitoIdentityProviderService.ForgetDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forget Device"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose registered device you want to forget.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forget Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forget Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forget Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ForgotPassword",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Forgot Password",
					"value": "AWSCognitoIdentityProviderService.ForgotPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the client associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Secret Hash",
			"name": "SecretHash",
			"type": "string",
			"default": "",
			"description": "A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.",
			"routing": {
				"send": {
					"property": "SecretHash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user for whom you want to enter a code to reset a forgotten password.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ForgotPassword</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ForgotPassword API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>user migration</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ForgotPassword request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Forgot Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetCSVHeader",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CSV Header"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetCSVHeader",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get CSV Header",
					"value": "AWSCognitoIdentityProviderService.GetCSVHeader"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CSV Header"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are to be imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CSV Header"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CSV Header"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetDevice",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get Device",
					"value": "AWSCognitoIdentityProviderService.GetDevice"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose device information you want to request.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get Group",
					"value": "AWSCognitoIdentityProviderService.GetGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Identity Provider By Identifier"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get Identity Provider By Identifier",
					"value": "AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Identity Provider By Identifier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Identity Provider By Identifier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idp Identifier",
			"name": "IdpIdentifier",
			"type": "string",
			"default": "",
			"description": "The IdP identifier.",
			"routing": {
				"send": {
					"property": "IdpIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Identity Provider By Identifier"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Identity Provider By Identifier"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Signing Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetSigningCertificate",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get Signing Certificate",
					"value": "AWSCognitoIdentityProviderService.GetSigningCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Signing Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Signing Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Signing Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get UI Customization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetUICustomization",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get UI Customization",
					"value": "AWSCognitoIdentityProviderService.GetUICustomization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get UI Customization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get UI Customization"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The client ID for the client app.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get UI Customization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get UI Customization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get User",
					"value": "AWSCognitoIdentityProviderService.GetUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A non-expired access token for the user whose information you want to query.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get User Attribute Verification Code",
					"value": "AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A non-expired access token for the user whose attribute verification code you want to generate.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attribute Name",
			"name": "AttributeName",
			"type": "string",
			"default": "",
			"description": "The attribute name returned by the server response to get the user attribute verification code.",
			"routing": {
				"send": {
					"property": "AttributeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the GetUserAttributeVerificationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your GetUserAttributeVerificationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Attribute Verification Code"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GetUserPoolMfaConfig",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Get User Pool Mfa Config",
					"value": "AWSCognitoIdentityProviderService.GetUserPoolMfaConfig"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Pool Mfa Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.GlobalSignOut",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Global Sign Out",
					"value": "AWSCognitoIdentityProviderService.GlobalSignOut"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Global Sign Out"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user who you want to sign out.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Global Sign Out"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.InitiateAuth",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Initiate Auth",
					"value": "AWSCognitoIdentityProviderService.InitiateAuth"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Auth Flow",
			"name": "AuthFlow",
			"type": "options",
			"default": "USER_SRP_AUTH",
			"description": "<p>The authentication flow for this call to run. The API action will depend on this value. For example:</p> <ul> <li> <p> <code>REFRESH_TOKEN_AUTH</code> takes in a valid refresh token and returns new tokens.</p> </li> <li> <p> <code>USER_SRP_AUTH</code> takes in <code>USERNAME</code> and <code>SRP_A</code> and returns the SRP variables to be used for next challenge execution.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code> takes in <code>USERNAME</code> and <code>PASSWORD</code> and returns the next challenge or tokens.</p> </li> </ul> <p>Valid values include:</p> <ul> <li> <p> <code>USER_SRP_AUTH</code>: Authentication flow for the Secure Remote Password (SRP) protocol.</p> </li> <li> <p> <code>REFRESH_TOKEN_AUTH</code>/<code>REFRESH_TOKEN</code>: Authentication flow for refreshing the access token and ID token by supplying a valid refresh token.</p> </li> <li> <p> <code>CUSTOM_AUTH</code>: Custom authentication flow.</p> </li> <li> <p> <code>USER_PASSWORD_AUTH</code>: Non-SRP authentication flow; user name and password are passed directly. If a user migration Lambda trigger is set, this flow will invoke the user migration Lambda if it doesn't find the user name in the user pool. </p> </li> </ul> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
			"options": [
				{
					"name": "USER SRP AUTH",
					"value": "USER_SRP_AUTH"
				},
				{
					"name": "REFRESH TOKEN AUTH",
					"value": "REFRESH_TOKEN_AUTH"
				},
				{
					"name": "REFRESH TOKEN",
					"value": "REFRESH_TOKEN"
				},
				{
					"name": "CUSTOM AUTH",
					"value": "CUSTOM_AUTH"
				},
				{
					"name": "ADMIN NO SRP AUTH",
					"value": "ADMIN_NO_SRP_AUTH"
				},
				{
					"name": "USER PASSWORD AUTH",
					"value": "USER_PASSWORD_AUTH"
				},
				{
					"name": "ADMIN USER PASSWORD AUTH",
					"value": "ADMIN_USER_PASSWORD_AUTH"
				}
			],
			"routing": {
				"send": {
					"property": "AuthFlow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Auth Parameters",
			"name": "AuthParameters",
			"type": "json",
			"default": "{}",
			"description": "<p>The authentication parameters. These are inputs corresponding to the <code>AuthFlow</code> that you're invoking. The required values depend on the value of <code>AuthFlow</code>:</p> <ul> <li> <p>For <code>USER_SRP_AUTH</code>: <code>USERNAME</code> (required), <code>SRP_A</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>REFRESH_TOKEN_AUTH/REFRESH_TOKEN</code>: <code>REFRESH_TOKEN</code> (required), <code>SECRET_HASH</code> (required if the app client is configured with a client secret), <code>DEVICE_KEY</code>.</p> </li> <li> <p>For <code>CUSTOM_AUTH</code>: <code>USERNAME</code> (required), <code>SECRET_HASH</code> (if app client is configured with client secret), <code>DEVICE_KEY</code>. To start the authentication flow with password verification, include <code>ChallengeName: SRP_A</code> and <code>SRP_A: (The SRP_A Value)</code>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AuthParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for certain custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the InitiateAuth API action, Amazon Cognito invokes the Lambda functions that are specified for various triggers. The ClientMetadata value is passed as input to the functions for only the following triggers:</p> <ul> <li> <p>Pre signup</p> </li> <li> <p>Pre authentication</p> </li> <li> <p>User migration</p> </li> </ul> <p>When Amazon Cognito invokes the functions for these triggers, it passes a JSON payload, which the function receives as input. This payload contains a <code>validationData</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your InitiateAuth request. In your function code in Lambda, you can process the <code>validationData</code> value to enhance your workflow for your specific needs.</p> <p>When you use the InitiateAuth API action, Amazon Cognito also invokes the functions for the following triggers, but it doesn't provide the ClientMetadata value as input:</p> <ul> <li> <p>Post authentication</p> </li> <li> <p>Custom message</p> </li> <li> <p>Pre token generation</p> </li> <li> <p>Create auth challenge</p> </li> <li> <p>Define auth challenge</p> </li> <li> <p>Verify auth challenge</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>InitiateAuth</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Initiate Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListDevices",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Devices",
					"value": "AWSCognitoIdentityProviderService.ListDevices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose list of devices you want to view.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The limit of the device request.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Pagination Token",
			"name": "PaginationToken",
			"type": "string",
			"default": "",
			"description": "The pagination token for the list request.",
			"routing": {
				"send": {
					"property": "PaginationToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Devices"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListGroups",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Groups",
					"value": "AWSCognitoIdentityProviderService.ListGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The limit of the request to list groups.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListIdentityProviders",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Identity Providers",
					"value": "AWSCognitoIdentityProviderService.ListIdentityProviders"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of IdPs to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Identity Providers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListResourceServers",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Resource Servers",
					"value": "AWSCognitoIdentityProviderService.ListResourceServers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of resource servers to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Servers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Tags For Resource",
					"value": "AWSCognitoIdentityProviderService.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListUserImportJobs",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List User Import Jobs",
					"value": "AWSCognitoIdentityProviderService.ListUserImportJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are being imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of import jobs you want the request to return.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Pagination Token",
			"name": "PaginationToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to <code>ListUserImportJobs</code>, which can be used to return the next set of import jobs in the list.",
			"routing": {
				"send": {
					"property": "PaginationToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListUserPoolClients",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List User Pool Clients",
					"value": "AWSCognitoIdentityProviderService.ListUserPoolClients"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to list user pool clients.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results you want the request to return when listing the user pool clients.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pool Clients"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListUserPools",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List User Pools",
					"value": "AWSCognitoIdentityProviderService.ListUserPools"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results you want the request to return when listing the user pools.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Pools"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Pagination Token",
			"name": "PaginationToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PaginationToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListUsers",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Users",
					"value": "AWSCognitoIdentityProviderService.ListUsers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool on which the search should be performed.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Attributes To Get",
			"name": "AttributesToGet",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings, where each string is the name of a user attribute to be returned for each user in the search results. If the array is null, all attributes are returned.",
			"routing": {
				"send": {
					"property": "AttributesToGet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "Maximum number of users to be returned.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Pagination Token",
			"name": "PaginationToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "PaginationToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "string",
			"default": "",
			"description": "<p>A filter string of the form \"<i>AttributeName</i> <i>Filter-Type</i> \"<i>AttributeValue</i>\"\". Quotation marks within the filter string must be escaped using the backslash (\\) character. For example, \"<code>family_name</code> = \\\"Reddy\\\"\".</p> <ul> <li> <p> <i>AttributeName</i>: The name of the attribute to search for. You can only search for one attribute at a time.</p> </li> <li> <p> <i>Filter-Type</i>: For an exact match, use =, for example, \"<code>given_name</code> = \\\"Jon\\\"\". For a prefix (\"starts with\") match, use ^=, for example, \"<code>given_name</code> ^= \\\"Jon\\\"\". </p> </li> <li> <p> <i>AttributeValue</i>: The attribute value that must be matched for each user.</p> </li> </ul> <p>If the filter string is empty, <code>ListUsers</code> returns all users in the user pool.</p> <p>You can only search for the following standard attributes:</p> <ul> <li> <p> <code>username</code> (case-sensitive)</p> </li> <li> <p> <code>email</code> </p> </li> <li> <p> <code>phone_number</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>given_name</code> </p> </li> <li> <p> <code>family_name</code> </p> </li> <li> <p> <code>preferred_username</code> </p> </li> <li> <p> <code>cognito:user_status</code> (called <b>Status</b> in the Console) (case-insensitive)</p> </li> <li> <p> <code>status (called <b>Enabled</b> in the Console) (case-sensitive)</code> </p> </li> <li> <p> <code>sub</code> </p> </li> </ul> <p>Custom attributes aren't searchable.</p> <note> <p>You can also list users with a client-side filter. The server-side filter matches no more than one attribute. For an advanced search, use a client-side filter with the <code>--query</code> parameter of the <code>list-users</code> action in the CLI. When you use a client-side filter, ListUsers returns a paginated list of zero or more users. You can receive multiple pages in a row with zero results. Repeat the query with each pagination token that is returned until you receive a null pagination token value, and then review the combined result. </p> <p>For more information about server-side and client-side filtering, see <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html\">FilteringCLI output</a> in the <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html\">Command Line Interface User Guide</a>. </p> </note> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-using-listusers-api\">Searching for Users Using the ListUsers API</a> and <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/how-to-manage-user-accounts.html#cognito-user-pools-searching-for-users-listusers-api-examples\">Examples of Using the ListUsers API</a> in the <i>Amazon Cognito Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ListUsersInGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service List Users In Group",
					"value": "AWSCognitoIdentityProviderService.ListUsersInGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The limit of the request to list users.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users In Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.ResendConfirmationCode",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Resend Confirmation Code",
					"value": "AWSCognitoIdentityProviderService.ResendConfirmationCode"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the client associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "Secret Hash",
			"name": "SecretHash",
			"type": "string",
			"default": "",
			"description": "A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.",
			"routing": {
				"send": {
					"property": "SecretHash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The <code>username</code> attribute of the user to whom you want to resend a confirmation code.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>ResendConfirmationCode</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the ResendConfirmationCode API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your ResendConfirmationCode request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resend Confirmation Code"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.RespondToAuthChallenge",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Respond To Auth Challenge",
					"value": "AWSCognitoIdentityProviderService.RespondToAuthChallenge"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The app client ID.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Challenge Name",
			"name": "ChallengeName",
			"type": "options",
			"default": "SMS_MFA",
			"description": "<p>The challenge name. For more information, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_InitiateAuth.html\">InitiateAuth</a>.</p> <p> <code>ADMIN_NO_SRP_AUTH</code> isn't a valid value.</p>",
			"options": [
				{
					"name": "SMS MFA",
					"value": "SMS_MFA"
				},
				{
					"name": "SOFTWARE TOKEN MFA",
					"value": "SOFTWARE_TOKEN_MFA"
				},
				{
					"name": "SELECT MFA TYPE",
					"value": "SELECT_MFA_TYPE"
				},
				{
					"name": "MFA SETUP",
					"value": "MFA_SETUP"
				},
				{
					"name": "PASSWORD VERIFIER",
					"value": "PASSWORD_VERIFIER"
				},
				{
					"name": "CUSTOM CHALLENGE",
					"value": "CUSTOM_CHALLENGE"
				},
				{
					"name": "DEVICE SRP AUTH",
					"value": "DEVICE_SRP_AUTH"
				},
				{
					"name": "DEVICE PASSWORD VERIFIER",
					"value": "DEVICE_PASSWORD_VERIFIER"
				},
				{
					"name": "ADMIN NO SRP AUTH",
					"value": "ADMIN_NO_SRP_AUTH"
				},
				{
					"name": "NEW PASSWORD REQUIRED",
					"value": "NEW_PASSWORD_REQUIRED"
				}
			],
			"routing": {
				"send": {
					"property": "ChallengeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "Session",
			"type": "string",
			"default": "",
			"description": "The session that should be passed both ways in challenge-response calls to the service. If <code>InitiateAuth</code> or <code>RespondToAuthChallenge</code> API call determines that the caller must pass another challenge, they return a session with other challenge parameters. This session should be passed as it is to the next <code>RespondToAuthChallenge</code> API call.",
			"routing": {
				"send": {
					"property": "Session",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Challenge Responses",
			"name": "ChallengeResponses",
			"type": "json",
			"default": "{}",
			"description": "<p>The challenge responses. These are inputs corresponding to the value of <code>ChallengeName</code>, for example:</p> <note> <p> <code>SECRET_HASH</code> (if app client is configured with client secret) applies to all of the inputs that follow (including <code>SOFTWARE_TOKEN_MFA</code>).</p> </note> <ul> <li> <p> <code>SMS_MFA</code>: <code>SMS_MFA_CODE</code>, <code>USERNAME</code>.</p> </li> <li> <p> <code>PASSWORD_VERIFIER</code>: <code>PASSWORD_CLAIM_SIGNATURE</code>, <code>PASSWORD_CLAIM_SECRET_BLOCK</code>, <code>TIMESTAMP</code>, <code>USERNAME</code>.</p> <note> <p> <code>PASSWORD_VERIFIER</code> requires <code>DEVICE_KEY</code> when you sign in with a remembered device.</p> </note> </li> <li> <p> <code>NEW_PASSWORD_REQUIRED</code>: <code>NEW_PASSWORD</code>, <code>USERNAME</code>, <code>SECRET_HASH</code> (if app client is configured with client secret). To set any required attributes that Amazon Cognito returned as <code>requiredAttributes</code> in the <code>InitiateAuth</code> response, add a <code>userAttributes.<i>attributename</i> </code> parameter. This parameter can also set values for writable attributes that aren't required by your user pool.</p> <note> <p>In a <code>NEW_PASSWORD_REQUIRED</code> challenge response, you can't modify a required attribute that already has a value. In <code>RespondToAuthChallenge</code>, set a value for any keys that Amazon Cognito returned in the <code>requiredAttributes</code> parameter, then use the <code>UpdateUserAttributes</code> API operation to modify the value of any additional attributes.</p> </note> </li> <li> <p> <code>SOFTWARE_TOKEN_MFA</code>: <code>USERNAME</code> and <code>SOFTWARE_TOKEN_MFA_CODE</code> are required attributes.</p> </li> <li> <p> <code>DEVICE_SRP_AUTH</code> requires <code>USERNAME</code>, <code>DEVICE_KEY</code>, <code>SRP_A</code> (and <code>SECRET_HASH</code>).</p> </li> <li> <p> <code>DEVICE_PASSWORD_VERIFIER</code> requires everything that <code>PASSWORD_VERIFIER</code> requires, plus <code>DEVICE_KEY</code>.</p> </li> <li> <p> <code>MFA_SETUP</code> requires <code>USERNAME</code>, plus you must use the session value returned by <code>VerifySoftwareToken</code> in the <code>Session</code> parameter.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ChallengeResponses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>RespondToAuthChallenge</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the RespondToAuthChallenge API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>post authentication</i>, <i>pre token generation</i>, <i>define auth challenge</i>, <i>create auth challenge</i>, and <i>verify auth challenge</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your RespondToAuthChallenge request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Respond To Auth Challenge"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.RevokeToken",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Revoke Token",
					"value": "AWSCognitoIdentityProviderService.RevokeToken"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Token",
			"name": "Token",
			"type": "string",
			"default": "",
			"description": "The refresh token that you want to revoke.",
			"routing": {
				"send": {
					"property": "Token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The client ID for the token that you want to revoke.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"displayName": "Client Secret",
			"name": "ClientSecret",
			"type": "string",
			"default": "",
			"description": "The secret for the client ID. This is required only if the client ID has a secret.",
			"routing": {
				"send": {
					"property": "ClientSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Token"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SetRiskConfiguration",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Set Risk Configuration",
					"value": "AWSCognitoIdentityProviderService.SetRiskConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID. ",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "<p>The app client ID. If <code>ClientId</code> is null, then the risk configuration is mapped to <code>userPoolId</code>. When the client ID is null, the same risk configuration is applied to all the clients in the userPool.</p> <p>Otherwise, <code>ClientId</code> is mapped to the client. When the client ID isn't null, the user pool configuration is overridden and the risk configuration for the client is used instead.</p>",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Compromised Credentials Risk Configuration",
			"name": "CompromisedCredentialsRiskConfiguration",
			"type": "json",
			"default": "{\n  \"EventFilter\": [\n    null\n  ],\n  \"Actions\": {}\n}",
			"description": "The compromised credentials risk configuration.",
			"routing": {
				"send": {
					"property": "CompromisedCredentialsRiskConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Account Takeover Risk Configuration",
			"name": "AccountTakeoverRiskConfiguration",
			"type": "json",
			"default": "{\n  \"NotifyConfiguration\": {\n    \"From\": {},\n    \"ReplyTo\": {},\n    \"SourceArn\": {},\n    \"BlockEmail\": {},\n    \"NoActionEmail\": {},\n    \"MfaEmail\": {}\n  },\n  \"Actions\": {}\n}",
			"description": "The account takeover risk configuration.",
			"routing": {
				"send": {
					"property": "AccountTakeoverRiskConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Risk Exception Configuration",
			"name": "RiskExceptionConfiguration",
			"type": "json",
			"default": "{\n  \"BlockedIPRangeList\": [\n    null\n  ],\n  \"SkippedIPRangeList\": {}\n}",
			"description": "The configuration to override the risk decision.",
			"routing": {
				"send": {
					"property": "RiskExceptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Risk Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SetUICustomization",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Set UI Customization",
					"value": "AWSCognitoIdentityProviderService.SetUICustomization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The client ID for the client app.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "CSS",
			"name": "CSS",
			"type": "string",
			"default": "",
			"description": "The CSS values in the UI customization.",
			"routing": {
				"send": {
					"property": "CSS",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "Image File",
			"name": "ImageFile",
			"type": "string",
			"default": "",
			"description": "The uploaded logo image for the UI customization.",
			"routing": {
				"send": {
					"property": "ImageFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set UI Customization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SetUserMFAPreference",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Set User MFA Preference",
					"value": "AWSCognitoIdentityProviderService.SetUserMFAPreference"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "SMS Mfa Settings",
			"name": "SMSMfaSettings",
			"type": "json",
			"default": "{\n  \"PreferredMfa\": {}\n}",
			"description": "The SMS text message multi-factor authentication (MFA) settings.",
			"routing": {
				"send": {
					"property": "SMSMfaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "Software Token Mfa Settings",
			"name": "SoftwareTokenMfaSettings",
			"type": "json",
			"default": "{\n  \"PreferredMfa\": {}\n}",
			"description": "The time-based one-time password (TOTP) software token MFA settings.",
			"routing": {
				"send": {
					"property": "SoftwareTokenMfaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose MFA preference you want to set.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User MFA Preference"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SetUserPoolMfaConfig",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Set User Pool Mfa Config",
					"value": "AWSCognitoIdentityProviderService.SetUserPoolMfaConfig"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "Sms Mfa Configuration",
			"name": "SmsMfaConfiguration",
			"type": "json",
			"default": "{\n  \"SmsConfiguration\": {}\n}",
			"description": "The SMS text message MFA configuration.",
			"routing": {
				"send": {
					"property": "SmsMfaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "Software Token Mfa Configuration",
			"name": "SoftwareTokenMfaConfiguration",
			"type": "json",
			"default": "{}",
			"description": "The software token MFA configuration.",
			"routing": {
				"send": {
					"property": "SoftwareTokenMfaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "Mfa Configuration",
			"name": "MfaConfiguration",
			"type": "options",
			"default": "OFF",
			"description": "<p>The MFA configuration. If you set the MfaConfiguration value to ‘ON’, only users who have set up an MFA factor can sign in. To learn more, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html\">Adding Multi-Factor Authentication (MFA) to a user pool</a>. Valid values include:</p> <ul> <li> <p> <code>OFF</code> MFA won't be used for any users.</p> </li> <li> <p> <code>ON</code> MFA is required for all users to sign in.</p> </li> <li> <p> <code>OPTIONAL</code> MFA will be required only for individual users who have an MFA factor activated.</p> </li> </ul>",
			"options": [
				{
					"name": "OFF",
					"value": "OFF"
				},
				{
					"name": "ON",
					"value": "ON"
				},
				{
					"name": "OPTIONAL",
					"value": "OPTIONAL"
				}
			],
			"routing": {
				"send": {
					"property": "MfaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Pool Mfa Config"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SetUserSettings",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Set User Settings",
					"value": "AWSCognitoIdentityProviderService.SetUserSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose user settings you want to configure.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "MFA Options",
			"name": "MFAOptions",
			"type": "json",
			"default": "[\n  {\n    \"AttributeName\": {}\n  }\n]",
			"description": "You can use this parameter only to set an SMS configuration that uses SMS for delivery.",
			"routing": {
				"send": {
					"property": "MFAOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set User Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.SignUp",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Sign Up",
					"value": "AWSCognitoIdentityProviderService.SignUp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the client associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Secret Hash",
			"name": "SecretHash",
			"type": "string",
			"default": "",
			"description": "A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool client and username plus the client ID in the message.",
			"routing": {
				"send": {
					"property": "SecretHash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name of the user you want to register.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password of the user you want to register.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "User Attributes",
			"name": "UserAttributes",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p>",
			"routing": {
				"send": {
					"property": "UserAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Validation Data",
			"name": "ValidationData",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The validation data in the request to register a user.",
			"routing": {
				"send": {
					"property": "ValidationData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Analytics Metadata",
			"name": "AnalyticsMetadata",
			"type": "json",
			"default": "{}",
			"description": "The Amazon Pinpoint analytics metadata that contributes to your metrics for <code>SignUp</code> calls.",
			"routing": {
				"send": {
					"property": "AnalyticsMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "User Context Data",
			"name": "UserContextData",
			"type": "json",
			"default": "{\n  \"EncodedData\": {}\n}",
			"description": "Contextual data about your user session, such as the device fingerprint, IP address, or location. Amazon Cognito advanced security evaluates the risk of an authentication event based on the context that your app generates and passes to Amazon Cognito when it makes API requests.",
			"routing": {
				"send": {
					"property": "UserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action triggers.</p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the SignUp API action, Amazon Cognito invokes any functions that are assigned to the following triggers: <i>pre sign-up</i>, <i>custom message</i>, and <i>post confirmation</i>. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your SignUp request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sign Up"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start User Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.StartUserImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Start User Import Job",
					"value": "AWSCognitoIdentityProviderService.StartUserImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are being imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The job ID for the user import job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start User Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start User Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop User Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.StopUserImportJob",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Stop User Import Job",
					"value": "AWSCognitoIdentityProviderService.StopUserImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool that the users are being imported into.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop User Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The job ID for the user import job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop User Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop User Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.TagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Tag Resource",
					"value": "AWSCognitoIdentityProviderService.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the user pool to assign the tags to.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to assign to the user pool.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Untag Resource",
					"value": "AWSCognitoIdentityProviderService.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the user pool that the tags are assigned to.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The keys of the tags to remove from the user pool.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateAuthEventFeedback",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update Auth Event Feedback",
					"value": "AWSCognitoIdentityProviderService.UpdateAuthEventFeedback"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user pool username.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event ID",
			"name": "EventId",
			"type": "string",
			"default": "",
			"description": "The event ID.",
			"routing": {
				"send": {
					"property": "EventId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Feedback Token",
			"name": "FeedbackToken",
			"type": "string",
			"default": "",
			"description": "The feedback token.",
			"routing": {
				"send": {
					"property": "FeedbackToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Feedback Value",
			"name": "FeedbackValue",
			"type": "options",
			"default": "Valid",
			"description": "The authentication event feedback value.",
			"options": [
				{
					"name": "Valid",
					"value": "Valid"
				},
				{
					"name": "Invalid",
					"value": "Invalid"
				}
			],
			"routing": {
				"send": {
					"property": "FeedbackValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Auth Event Feedback"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateDeviceStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update Device Status",
					"value": "AWSCognitoIdentityProviderService.UpdateDeviceStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose device status you want to update.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Key",
			"name": "DeviceKey",
			"type": "string",
			"default": "",
			"description": "The device key.",
			"routing": {
				"send": {
					"property": "DeviceKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "Device Remembered Status",
			"name": "DeviceRememberedStatus",
			"type": "options",
			"default": "remembered",
			"description": "The status of whether a device is remembered.",
			"options": [
				{
					"name": "Remembered",
					"value": "remembered"
				},
				{
					"name": "Not Remembered",
					"value": "not_remembered"
				}
			],
			"routing": {
				"send": {
					"property": "DeviceRememberedStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Device Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update Group",
					"value": "AWSCognitoIdentityProviderService.UpdateGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A string containing the new description of the group.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The new role Amazon Resource Name (ARN) for the group. This is used for setting the <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims in the token.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Precedence",
			"name": "Precedence",
			"type": "number",
			"default": 0,
			"description": "The new precedence value for the group. For more information about this parameter, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_CreateGroup.html\">CreateGroup</a>.",
			"routing": {
				"send": {
					"property": "Precedence",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateIdentityProvider",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update Identity Provider",
					"value": "AWSCognitoIdentityProviderService.UpdateIdentityProvider"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The IdP name.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Provider Details",
			"name": "ProviderDetails",
			"type": "json",
			"default": "{}",
			"description": "The IdP details to be updated, such as <code>MetadataURL</code> and <code>MetadataFile</code>.",
			"routing": {
				"send": {
					"property": "ProviderDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Attribute Mapping",
			"name": "AttributeMapping",
			"type": "json",
			"default": "{}",
			"description": "The IdP attribute mapping to be changed.",
			"routing": {
				"send": {
					"property": "AttributeMapping",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Idp Identifiers",
			"name": "IdpIdentifiers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of IdP identifiers.",
			"routing": {
				"send": {
					"property": "IdpIdentifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Identity Provider"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateResourceServer",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update Resource Server",
					"value": "AWSCognitoIdentityProviderService.UpdateResourceServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identifier",
			"name": "Identifier",
			"type": "string",
			"default": "",
			"description": "The identifier for the resource server.",
			"routing": {
				"send": {
					"property": "Identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the resource server.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Scopes",
			"name": "Scopes",
			"type": "json",
			"default": "[\n  {\n    \"ScopeDescription\": {}\n  }\n]",
			"description": "The scope values to be set for the resource server.",
			"routing": {
				"send": {
					"property": "Scopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateUserAttributes",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update User Attributes",
					"value": "AWSCognitoIdentityProviderService.UpdateUserAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Attributes",
			"name": "UserAttributes",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>An array of name-value pairs representing user attributes.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>If you have set an attribute to require verification before Amazon Cognito updates its value, this request doesn’t immediately update the value of that attribute. After your user receives and responds to a verification message to verify the new value, Amazon Cognito updates the attribute value. Your user can sign in and receive messages with the original attribute value until they verify the new value.</p>",
			"routing": {
				"send": {
					"property": "UserAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose user attributes you want to update.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Client Metadata",
			"name": "ClientMetadata",
			"type": "json",
			"default": "{}",
			"description": "<p>A map of custom key-value pairs that you can provide as input for any custom workflows that this action initiates. </p> <p>You create custom workflows by assigning Lambda functions to user pool triggers. When you use the UpdateUserAttributes API action, Amazon Cognito invokes the function that is assigned to the <i>custom message</i> trigger. When Amazon Cognito invokes this function, it passes a JSON payload, which the function receives as input. This payload contains a <code>clientMetadata</code> attribute, which provides the data that you assigned to the ClientMetadata parameter in your UpdateUserAttributes request. In your function code in Lambda, you can process the <code>clientMetadata</code> value to enhance your workflow for your specific needs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html\"> Customizing user pool Workflows with Lambda Triggers</a> in the <i>Amazon Cognito Developer Guide</i>.</p> <note> <p>When you use the ClientMetadata parameter, remember that Amazon Cognito won't do the following:</p> <ul> <li> <p>Store the ClientMetadata value. This data is available only to Lambda triggers that are assigned to a user pool to support custom workflows. If your user pool configuration doesn't include triggers, the ClientMetadata parameter serves no purpose.</p> </li> <li> <p>Validate the ClientMetadata value.</p> </li> <li> <p>Encrypt the ClientMetadata value. Don't use Amazon Cognito to provide sensitive information.</p> </li> </ul> </note>",
			"routing": {
				"send": {
					"property": "ClientMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateUserPool",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update User Pool",
					"value": "AWSCognitoIdentityProviderService.UpdateUserPool"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool you want to update.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Policies",
			"name": "Policies",
			"type": "json",
			"default": "{\n  \"PasswordPolicy\": {\n    \"MinimumLength\": {},\n    \"RequireUppercase\": {},\n    \"RequireLowercase\": {},\n    \"RequireNumbers\": {},\n    \"RequireSymbols\": {},\n    \"TemporaryPasswordValidityDays\": {}\n  }\n}",
			"description": "A container with the policies you want to update in a user pool.",
			"routing": {
				"send": {
					"property": "Policies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Deletion Protection",
			"name": "DeletionProtection",
			"type": "options",
			"default": "ACTIVE",
			"description": "<p>When active, <code>DeletionProtection</code> prevents accidental deletion of your user pool. Before you can delete a user pool that you have protected against deletion, you must deactivate this feature.</p> <p>When you try to delete a protected user pool in a <code>DeleteUserPool</code> API request, Amazon Cognito returns an <code>InvalidParameterException</code> error. To delete a protected user pool, send a new <code>DeleteUserPool</code> request after you deactivate deletion protection in an <code>UpdateUserPool</code> API request.</p>",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "DeletionProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Lambda Config",
			"name": "LambdaConfig",
			"type": "json",
			"default": "{\n  \"CustomMessage\": {},\n  \"PostConfirmation\": {},\n  \"PreAuthentication\": {},\n  \"PostAuthentication\": {},\n  \"DefineAuthChallenge\": {},\n  \"CreateAuthChallenge\": {},\n  \"VerifyAuthChallengeResponse\": {},\n  \"PreTokenGeneration\": {},\n  \"UserMigration\": {},\n  \"CustomSMSSender\": {},\n  \"CustomEmailSender\": {},\n  \"KMSKeyID\": {}\n}",
			"description": "The Lambda configuration information from the request to update the user pool.",
			"routing": {
				"send": {
					"property": "LambdaConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Auto Verified Attributes",
			"name": "AutoVerifiedAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The attributes that are automatically verified when Amazon Cognito requests to update user pools.",
			"routing": {
				"send": {
					"property": "AutoVerifiedAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Verification Message",
			"name": "SmsVerificationMessage",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "SmsVerificationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Verification Message",
			"name": "EmailVerificationMessage",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "EmailVerificationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Verification Subject",
			"name": "EmailVerificationSubject",
			"type": "string",
			"default": "",
			"description": "This parameter is no longer used. See <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerificationMessageTemplateType.html\">VerificationMessageTemplateType</a>.",
			"routing": {
				"send": {
					"property": "EmailVerificationSubject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Verification Message Template",
			"name": "VerificationMessageTemplate",
			"type": "json",
			"default": "{\n  \"EmailMessage\": {},\n  \"EmailSubject\": {},\n  \"EmailMessageByLink\": {},\n  \"EmailSubjectByLink\": {},\n  \"DefaultEmailOption\": {}\n}",
			"description": "The template for verification messages.",
			"routing": {
				"send": {
					"property": "VerificationMessageTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Authentication Message",
			"name": "SmsAuthenticationMessage",
			"type": "string",
			"default": "",
			"description": "The contents of the SMS authentication message.",
			"routing": {
				"send": {
					"property": "SmsAuthenticationMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Attribute Update Settings",
			"name": "UserAttributeUpdateSettings",
			"type": "json",
			"default": "{\n  \"AttributesRequireVerificationBeforeUpdate\": [\n    null\n  ]\n}",
			"description": "The settings for updates to user attributes. These settings include the property <code>AttributesRequireVerificationBeforeUpdate</code>, a user-pool setting that tells Amazon Cognito how to handle changes to the value of your users' email address and phone number attributes. For more information, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-email-phone-verification.html#user-pool-settings-verifications-verify-attribute-updates\"> Verifying updates to email addresses and phone numbers</a>.",
			"routing": {
				"send": {
					"property": "UserAttributeUpdateSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Mfa Configuration",
			"name": "MfaConfiguration",
			"type": "options",
			"default": "OFF",
			"description": "<p>Possible values include:</p> <ul> <li> <p> <code>OFF</code> - MFA tokens aren't required and can't be specified during user registration.</p> </li> <li> <p> <code>ON</code> - MFA tokens are required for all user registrations. You can only specify ON when you're initially creating a user pool. You can use the <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserPoolMfaConfig.html\">SetUserPoolMfaConfig</a> API operation to turn MFA \"ON\" for existing user pools. </p> </li> <li> <p> <code>OPTIONAL</code> - Users have the option when registering to create an MFA token.</p> </li> </ul>",
			"options": [
				{
					"name": "OFF",
					"value": "OFF"
				},
				{
					"name": "ON",
					"value": "ON"
				},
				{
					"name": "OPTIONAL",
					"value": "OPTIONAL"
				}
			],
			"routing": {
				"send": {
					"property": "MfaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Device Configuration",
			"name": "DeviceConfiguration",
			"type": "json",
			"default": "{\n  \"DeviceOnlyRememberedOnUserPrompt\": {}\n}",
			"description": "<p>The device-remembering configuration for a user pool. A null value indicates that you have deactivated device remembering in your user pool.</p> <note> <p>When you provide a value for any <code>DeviceConfiguration</code> field, you activate the Amazon Cognito device-remembering feature.</p> </note>",
			"routing": {
				"send": {
					"property": "DeviceConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Email Configuration",
			"name": "EmailConfiguration",
			"type": "json",
			"default": "{\n  \"ReplyToEmailAddress\": {},\n  \"EmailSendingAccount\": {},\n  \"From\": {},\n  \"ConfigurationSet\": {}\n}",
			"description": "The email configuration of your user pool. The email configuration type sets your preferred sending method, Amazon Web Services Region, and sender for email invitation and verification messages from your user pool.",
			"routing": {
				"send": {
					"property": "EmailConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Sms Configuration",
			"name": "SmsConfiguration",
			"type": "json",
			"default": "{\n  \"ExternalId\": {},\n  \"SnsRegion\": {}\n}",
			"description": "The SMS configuration with the settings that your Amazon Cognito user pool must use to send an SMS message from your Amazon Web Services account through Amazon Simple Notification Service. To send SMS messages with Amazon SNS in the Amazon Web Services Region that you want, the Amazon Cognito user pool uses an Identity and Access Management (IAM) role in your Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "SmsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Pool Tags",
			"name": "UserPoolTags",
			"type": "json",
			"default": "{}",
			"description": "The tag keys and values to assign to the user pool. A tag is a label that you can use to categorize and manage user pools in different ways, such as by purpose, owner, environment, or other criteria.",
			"routing": {
				"send": {
					"property": "UserPoolTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Admin Create User Config",
			"name": "AdminCreateUserConfig",
			"type": "json",
			"default": "{\n  \"UnusedAccountValidityDays\": {},\n  \"InviteMessageTemplate\": {}\n}",
			"description": "The configuration for <code>AdminCreateUser</code> requests.",
			"routing": {
				"send": {
					"property": "AdminCreateUserConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "User Pool Add Ons",
			"name": "UserPoolAddOns",
			"type": "json",
			"default": "{}",
			"description": "Enables advanced security risk detection. Set the key <code>AdvancedSecurityMode</code> to the value \"AUDIT\".",
			"routing": {
				"send": {
					"property": "UserPoolAddOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Account Recovery Setting",
			"name": "AccountRecoverySetting",
			"type": "json",
			"default": "{\n  \"RecoveryMechanisms\": [\n    {\n      \"Priority\": {},\n      \"Name\": {}\n    }\n  ]\n}",
			"description": "The available verified method a user can use to recover their password when they call <code>ForgotPassword</code>. You can use this setting to define a preferred method when a user has more than one method available. With this setting, SMS doesn't qualify for a valid password recovery mechanism if the user also has SMS multi-factor authentication (MFA) activated. In the absence of this setting, Amazon Cognito uses the legacy behavior to determine the recovery method where SMS is preferred through email.",
			"routing": {
				"send": {
					"property": "AccountRecoverySetting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateUserPoolClient",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update User Pool Client",
					"value": "AWSCognitoIdentityProviderService.UpdateUserPoolClient"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The user pool ID for the user pool where you want to update the user pool client.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client ID",
			"name": "ClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the client associated with the user pool.",
			"routing": {
				"send": {
					"property": "ClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Client Name",
			"name": "ClientName",
			"type": "string",
			"default": "",
			"description": "The client name from the update user pool client request.",
			"routing": {
				"send": {
					"property": "ClientName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Refresh Token Validity",
			"name": "RefreshTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The refresh token time limit. After this limit expires, your user can't use their refresh token. To specify the time unit for <code>RefreshTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>RefreshTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>days</code>, your user can refresh their session and retrieve new access and ID tokens for 10 days.</p> <p>The default time unit for <code>RefreshTokenValidity</code> in an API request is days. You can't set <code>RefreshTokenValidity</code> to 0. If you do, Amazon Cognito overrides the value with the default value of 30 days. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your refresh tokens are valid for 30 days.</p>",
			"routing": {
				"send": {
					"property": "RefreshTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Access Token Validity",
			"name": "AccessTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The access token time limit. After this limit expires, your user can't use their access token. To specify the time unit for <code>AccessTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>AccessTokenValidity</code> to <code>10</code> and <code>TokenValidityUnits</code> to <code>hours</code>, your user can authorize access with their access token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your access tokens are valid for one hour.</p>",
			"routing": {
				"send": {
					"property": "AccessTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "ID Token Validity",
			"name": "IdTokenValidity",
			"type": "number",
			"default": 0,
			"description": "<p>The ID token time limit. After this limit expires, your user can't use their ID token. To specify the time unit for <code>IdTokenValidity</code> as <code>seconds</code>, <code>minutes</code>, <code>hours</code>, or <code>days</code>, set a <code>TokenValidityUnits</code> value in your API request.</p> <p>For example, when you set <code>IdTokenValidity</code> as <code>10</code> and <code>TokenValidityUnits</code> as <code>hours</code>, your user can authenticate their session with their ID token for 10 hours.</p> <p>The default time unit for <code>AccessTokenValidity</code> in an API request is hours. <i>Valid range</i> is displayed below in seconds.</p> <p>If you don't specify otherwise in the configuration of your app client, your ID tokens are valid for one hour.</p>",
			"routing": {
				"send": {
					"property": "IdTokenValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Token Validity Units",
			"name": "TokenValidityUnits",
			"type": "json",
			"default": "{\n  \"IdToken\": {},\n  \"RefreshToken\": {}\n}",
			"description": "The units in which the validity times are represented. The default unit for RefreshToken is days, and the default for ID and access tokens is hours.",
			"routing": {
				"send": {
					"property": "TokenValidityUnits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Read Attributes",
			"name": "ReadAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The read-only attributes of the user pool.",
			"routing": {
				"send": {
					"property": "ReadAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Write Attributes",
			"name": "WriteAttributes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The writeable attributes of the user pool.",
			"routing": {
				"send": {
					"property": "WriteAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Explicit Auth Flows",
			"name": "ExplicitAuthFlows",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The authentication flows that you want your user pool client to support. For each app client in your user pool, you can sign in your users with any combination of one or more flows, including with a user name and Secure Remote Password (SRP), a user name and password, or a custom authentication process that you define with Lambda functions.</p> <note> <p>If you don't specify a value for <code>ExplicitAuthFlows</code>, your user client supports <code>ALLOW_REFRESH_TOKEN_AUTH</code>, <code>ALLOW_USER_SRP_AUTH</code>, and <code>ALLOW_CUSTOM_AUTH</code>.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>ALLOW_ADMIN_USER_PASSWORD_AUTH</code>: Enable admin based user password authentication flow <code>ADMIN_USER_PASSWORD_AUTH</code>. This setting replaces the <code>ADMIN_NO_SRP_AUTH</code> setting. With this authentication flow, your app passes a user name and password to Amazon Cognito in the request, instead of using the Secure Remote Password (SRP) protocol to securely transmit the password.</p> </li> <li> <p> <code>ALLOW_CUSTOM_AUTH</code>: Enable Lambda trigger based authentication.</p> </li> <li> <p> <code>ALLOW_USER_PASSWORD_AUTH</code>: Enable user password-based authentication. In this flow, Amazon Cognito receives the password in the request instead of using the SRP protocol to verify passwords.</p> </li> <li> <p> <code>ALLOW_USER_SRP_AUTH</code>: Enable SRP-based authentication.</p> </li> <li> <p> <code>ALLOW_REFRESH_TOKEN_AUTH</code>: Enable authflow to refresh tokens.</p> </li> </ul> <p>In some environments, you will see the values <code>ADMIN_NO_SRP_AUTH</code>, <code>CUSTOM_AUTH_FLOW_ONLY</code>, or <code>USER_PASSWORD_AUTH</code>. You can't assign these legacy <code>ExplicitAuthFlows</code> values to user pool clients at the same time as values that begin with <code>ALLOW_</code>, like <code>ALLOW_USER_SRP_AUTH</code>.</p>",
			"routing": {
				"send": {
					"property": "ExplicitAuthFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Supported Identity Providers",
			"name": "SupportedIdentityProviders",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of provider names for the IdPs that this client supports. The following are supported: <code>COGNITO</code>, <code>Facebook</code>, <code>Google</code>, <code>SignInWithApple</code>, <code>LoginWithAmazon</code>, and the names of your own SAML and OIDC providers.",
			"routing": {
				"send": {
					"property": "SupportedIdentityProviders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Callback UR Ls",
			"name": "CallbackURLs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of allowed redirect (callback) URLs for the IdPs.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href=\"https://tools.ietf.org/html/rfc6749#section-3.1.2\">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for http://localhost for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>",
			"routing": {
				"send": {
					"property": "CallbackURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Logout UR Ls",
			"name": "LogoutURLs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of allowed logout URLs for the IdPs.",
			"routing": {
				"send": {
					"property": "LogoutURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Default Redirect URI",
			"name": "DefaultRedirectURI",
			"type": "string",
			"default": "",
			"description": "<p>The default redirect URI. Must be in the <code>CallbackURLs</code> list.</p> <p>A redirect URI must:</p> <ul> <li> <p>Be an absolute URI.</p> </li> <li> <p>Be registered with the authorization server.</p> </li> <li> <p>Not include a fragment component.</p> </li> </ul> <p>See <a href=\"https://tools.ietf.org/html/rfc6749#section-3.1.2\">OAuth 2.0 - Redirection Endpoint</a>.</p> <p>Amazon Cognito requires HTTPS over HTTP except for <code>http://localhost</code> for testing purposes only.</p> <p>App callback URLs such as <code>myapp://example</code> are also supported.</p>",
			"routing": {
				"send": {
					"property": "DefaultRedirectURI",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Flows",
			"name": "AllowedOAuthFlows",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The allowed OAuth flows.</p> <dl> <dt>code</dt> <dd> <p>Use a code grant flow, which provides an authorization code as the response. This code can be exchanged for access tokens with the <code>/oauth2/token</code> endpoint.</p> </dd> <dt>implicit</dt> <dd> <p>Issue the access token (and, optionally, ID token, based on scopes) directly to your user.</p> </dd> <dt>client_credentials</dt> <dd> <p>Issue the access token from the <code>/oauth2/token</code> endpoint directly to a non-person user using a combination of the client ID and client secret.</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "AllowedOAuthFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Scopes",
			"name": "AllowedOAuthScopes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The allowed OAuth scopes. Possible values provided by OAuth are <code>phone</code>, <code>email</code>, <code>openid</code>, and <code>profile</code>. Possible values provided by Amazon Web Services are <code>aws.cognito.signin.user.admin</code>. Custom scopes created in Resource Servers are also supported.",
			"routing": {
				"send": {
					"property": "AllowedOAuthScopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Allowed O Auth Flows User Pool Client",
			"name": "AllowedOAuthFlowsUserPoolClient",
			"type": "boolean",
			"default": true,
			"description": "Set to true if the client is allowed to follow the OAuth protocol when interacting with Amazon Cognito user pools.",
			"routing": {
				"send": {
					"property": "AllowedOAuthFlowsUserPoolClient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Analytics Configuration",
			"name": "AnalyticsConfiguration",
			"type": "json",
			"default": "{\n  \"ApplicationArn\": {},\n  \"RoleArn\": {},\n  \"ExternalId\": {},\n  \"UserDataShared\": {}\n}",
			"description": "<p>The Amazon Pinpoint analytics configuration necessary to collect metrics for this user pool.</p> <note> <p>In Amazon Web Services Regions where Amazon Pinpoint isn't available, user pools only support sending events to Amazon Pinpoint projects in us-east-1. In Regions where Amazon Pinpoint is available, user pools support sending events to Amazon Pinpoint projects within that same Region.</p> </note>",
			"routing": {
				"send": {
					"property": "AnalyticsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Prevent User Existence Errors",
			"name": "PreventUserExistenceErrors",
			"type": "options",
			"default": "LEGACY",
			"description": "<p>Errors and responses that you want Amazon Cognito APIs to return during authentication, account confirmation, and password recovery when the user doesn't exist in the user pool. When set to <code>ENABLED</code> and the user doesn't exist, authentication returns an error indicating either the username or password was incorrect. Account confirmation and password recovery return a response indicating a code was sent to a simulated destination. When set to <code>LEGACY</code>, those APIs return a <code>UserNotFoundException</code> exception if the user doesn't exist in the user pool.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ENABLED</code> - This prevents user existence-related errors.</p> </li> <li> <p> <code>LEGACY</code> - This represents the early behavior of Amazon Cognito where user existence related errors aren't prevented.</p> </li> </ul>",
			"options": [
				{
					"name": "LEGACY",
					"value": "LEGACY"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "PreventUserExistenceErrors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Enable Token Revocation",
			"name": "EnableTokenRevocation",
			"type": "boolean",
			"default": true,
			"description": "Activates or deactivates token revocation. For more information about revoking tokens, see <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_RevokeToken.html\">RevokeToken</a>.",
			"routing": {
				"send": {
					"property": "EnableTokenRevocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Enable Propagate Additional User Context Data",
			"name": "EnablePropagateAdditionalUserContextData",
			"type": "boolean",
			"default": true,
			"description": "Activates the propagation of additional user context data. For more information about propagation of user context data, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-settings-advanced-security.html\"> Adding advanced security to a user pool</a>. If you don’t include this parameter, you can't send device fingerprint information, including source IP address, to Amazon Cognito advanced security. You can only activate <code>EnablePropagateAdditionalUserContextData</code> in an app client that has a client secret.",
			"routing": {
				"send": {
					"property": "EnablePropagateAdditionalUserContextData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Auth Session Validity",
			"name": "AuthSessionValidity",
			"type": "number",
			"default": 0,
			"description": "Amazon Cognito creates a session token for each API request in an authentication flow. <code>AuthSessionValidity</code> is the duration, in minutes, of that session token. Your user pool native user must respond to each authentication challenge before the session expires.",
			"routing": {
				"send": {
					"property": "AuthSessionValidity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Client"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.UpdateUserPoolDomain",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Update User Pool Domain",
					"value": "AWSCognitoIdentityProviderService.UpdateUserPoolDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain",
			"name": "Domain",
			"type": "string",
			"default": "",
			"description": "<p>The domain name for the custom domain that hosts the sign-up and sign-in pages for your application. One example might be <code>auth.example.com</code>. </p> <p>This string can include only lowercase letters, numbers, and hyphens. Don't use a hyphen for the first or last character. Use periods to separate subdomain names.</p>",
			"routing": {
				"send": {
					"property": "Domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool ID",
			"name": "UserPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the user pool that is associated with the custom domain whose certificate you're updating.",
			"routing": {
				"send": {
					"property": "UserPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Custom Domain Config",
			"name": "CustomDomainConfig",
			"type": "json",
			"default": "{}",
			"description": "The configuration for a custom domain that hosts the sign-up and sign-in pages for your application. Use this object to specify an SSL certificate that is managed by ACM.",
			"routing": {
				"send": {
					"property": "CustomDomainConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Pool Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.VerifySoftwareToken",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Verify Software Token",
					"value": "AWSCognitoIdentityProviderService.VerifySoftwareToken"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose software token you want to verify.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "Session",
			"type": "string",
			"default": "",
			"description": "The session that should be passed both ways in challenge-response calls to the service.",
			"routing": {
				"send": {
					"property": "Session",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Code",
			"name": "UserCode",
			"type": "string",
			"default": "",
			"description": "The one- time password computed using the secret code returned by <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AssociateSoftwareToken.html\">AssociateSoftwareToken</a>.",
			"routing": {
				"send": {
					"property": "UserCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "Friendly Device Name",
			"name": "FriendlyDeviceName",
			"type": "string",
			"default": "",
			"description": "The friendly device name.",
			"routing": {
				"send": {
					"property": "FriendlyDeviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify Software Token"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSCognitoIdentityProviderService.VerifyUserAttribute",
			"type": "options",
			"options": [
				{
					"name": "AWS Cognito Identity Provider Service Verify User Attribute",
					"value": "AWSCognitoIdentityProviderService.VerifyUserAttribute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "AccessToken",
			"type": "string",
			"default": "",
			"description": "A valid access token that Amazon Cognito issued to the user whose user attributes you want to verify.",
			"routing": {
				"send": {
					"property": "AccessToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attribute Name",
			"name": "AttributeName",
			"type": "string",
			"default": "",
			"description": "The attribute name in the request to verify user attributes.",
			"routing": {
				"send": {
					"property": "AttributeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Code",
			"name": "Code",
			"type": "string",
			"default": "",
			"description": "The verification code in the request to verify user attributes.",
			"routing": {
				"send": {
					"property": "Code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Verify User Attribute"
					]
				}
			}
		},
];
