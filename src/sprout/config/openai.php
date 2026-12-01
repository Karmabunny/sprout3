<?php

/**
 * API Key for using GPT endpoints and such from OpenAI
 */
$config['secret_key'] = '';


/**
 * Config options for chat completion requests
 */
$config['chat_completion'] = [
    'model' => 'gpt-6-luna',
    'max_completion_tokens' => 3000,
    'reasoning_effort' => 'none',
];
